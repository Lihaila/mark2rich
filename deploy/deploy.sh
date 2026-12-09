#!/usr/bin/env bash
# Build and push mark2rich to lihaila.com/mark2rich/. Usage: ./deploy/deploy.sh
# The lihaila-site deploy excludes /mark2rich from its rsync --delete, so the two never clash.
set -euo pipefail
TARGET="${1:-ubuntu@54.83.190.141}"
SRC="$(cd "$(dirname "$0")/.." && pwd)"
python3 "$SRC/build.py"
rsync -avz --delete "$SRC/dist/mark2rich/" "$TARGET":/var/www/lihaila.com/mark2rich/
echo "deployed to https://lihaila.com/mark2rich/"
