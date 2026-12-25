#!/bin/sh
# usage: build.sh <whisker-valley checkout> <output folder>
# Applies our changes (whisker-valley.patch) once, builds, and copies the playable page only.
set -e
here=$(cd "$(dirname "$0")" && pwd); src=$(cd "$1" && pwd); mkdir -p "$2"; out=$(cd "$2" && pwd)
git -C "$src" apply --reverse --check "$here/whisker-valley.patch" 2>/dev/null || git -C "$src" apply "$here/whisker-valley.patch"
[ -d "$src/node_modules" ] || (cd "$src" && npm ci --ignore-scripts --no-audit --no-fund)
# our own sounds in place of the generated ones; the camera mode is off, so its model stays out
python3 -I "$here/sounds.py" "$src/public/assets/audio"
(cd "$src" && npx tsc -p tsconfig.json && npx vite build)
rm -rf "$out"/*; cp -r "$src/dist/." "$out/"; rm -rf "$out/assets/models" "$out/assets/CREDITS.md"
