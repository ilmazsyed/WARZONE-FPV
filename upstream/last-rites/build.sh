#!/bin/sh
# usage: build.sh <last-rites checkout> <output folder>
# Applies our changes (last-rites.patch) once, builds, and copies the playable page only.
set -e
here=$(cd "$(dirname "$0")" && pwd); src=$(cd "$1" && pwd); mkdir -p "$2"; out=$(cd "$2" && pwd)
git -C "$src" apply --reverse --check "$here/last-rites.patch" 2>/dev/null || git -C "$src" apply "$here/last-rites.patch"
[ -d "$src/node_modules" ] || (cd "$src" && npm ci --ignore-scripts --no-audit --no-fund)
(cd "$src" && npx vite build --base=./)
rm -rf "$out"/*; cp -r "$src/dist/." "$out/"; find "$out" -name "*.md" -delete
# the loading picture: our own shot of the two free fighters in place of the original one
cp "$here/wide.jpg" "$out/first/wide.jpg"; rm -f "$out/first/tall.jpg"
