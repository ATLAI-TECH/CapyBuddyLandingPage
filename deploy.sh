#!/bin/bash
# Auto-pull deploy script for CapyBuddyLandingPage (Astro).
# Checks if remote has new commits; if so pulls, rebuilds, and swaps dist/ in.
# nginx serves $REPO/dist, so the build must succeed before anything is swapped.

REPO=/www/wwwroot/CapyBuddyLandingPage
LOG="$REPO/deploy.log"
BUILD_DIR="$REPO/.dist-build"

# node/npm live under nvm, which cron and systemd do not put on PATH.
NODE_BIN=/root/.nvm/versions/node/v24.13.1/bin
export PATH="$NODE_BIN:$PATH"

cd "$REPO" || exit 1

fail() {
    {
        echo "$(date '+%Y-%m-%d %H:%M:%S') Deploy FAILED: $1 (still at $(git log --oneline -1))"
        echo "$2" | sed 's/^/    /'
    } >> "$LOG"
    rm -rf "$BUILD_DIR"
    exit 1
}

git fetch origin main --quiet 2>/dev/null

LOCAL=$(git rev-parse HEAD)
REMOTE=$(git rev-parse origin/main)

if [ "$LOCAL" = "$REMOTE" ]; then
    exit 0
fi

# --ff-only: never auto-merge. A diverged branch is a human problem, not a
# silent merge commit on a production server.
OUTPUT=$(git pull --ff-only origin main --quiet 2>&1) || fail "git pull" "$OUTPUT"

# Reinstall only when the lockfile actually moved (or deps are missing).
if [ ! -d node_modules ] || ! git diff --quiet "$LOCAL" HEAD -- package-lock.json; then
    OUTPUT=$(npm ci 2>&1) || fail "npm ci" "$OUTPUT"
fi

# Build to a scratch dir so a broken build can never take the live site down.
rm -rf "$BUILD_DIR"
OUTPUT=$(npm run build -- --outDir "$BUILD_DIR" 2>&1) || fail "npm run build" "$OUTPUT"

if [ ! -f "$BUILD_DIR/index.html" ]; then
    fail "build produced no index.html" "$OUTPUT"
fi

rm -rf "$REPO/dist.old"
[ -d "$REPO/dist" ] && mv "$REPO/dist" "$REPO/dist.old"
mv "$BUILD_DIR" "$REPO/dist" || fail "dist swap" "could not move $BUILD_DIR into place"
rm -rf "$REPO/dist.old"

echo "$(date '+%Y-%m-%d %H:%M:%S') Deployed: $(git log --oneline -1)" >> "$LOG"
