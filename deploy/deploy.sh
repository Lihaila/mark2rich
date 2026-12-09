#!/usr/bin/env bash
# Build and push mark2rich to lihaila.com/mark2rich/. Usage: ./deploy/deploy.sh
# The lihaila-site deploy excludes /mark2rich from its rsync --delete, so the two never clash.
set -euo pipefail
# The server (user@host) comes from the first argument or deploy/.target (not in git).
TARGET="${1:-$(cat "$(dirname "$0")/.target" 2>/dev/null || true)}"
[ -n "$TARGET" ] || { echo "usage: deploy/deploy.sh user@host  (or put it in deploy/.target)"; exit 1; }
SRC="$(cd "$(dirname "$0")/.." && pwd)"
python3 "$SRC/build.py"
rsync -avz --delete "$SRC/dist/mark2rich/" "$TARGET":/var/www/lihaila.com/mark2rich/
echo "deployed to https://lihaila.com/mark2rich/"
