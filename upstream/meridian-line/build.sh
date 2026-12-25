#!/bin/sh
# usage: build.sh <meridian-line checkout> <output folder>
# Applies our changes (meridian-line.patch) once, builds, and copies the playable page only.
set -e
here=$(cd "$(dirname "$0")" && pwd); src=$(cd "$1" && pwd); mkdir -p "$2"; out=$(cd "$2" && pwd)
git -C "$src" apply --reverse --check "$here/meridian-line.patch" 2>/dev/null || git -C "$src" apply "$here/meridian-line.patch"
[ -d "$src/node_modules" ] || (cd "$src" && npm ci --ignore-scripts --no-audit --no-fund)
(cd "$src" && npx vite build)
rm -rf "$out"/*; cp -r "$src/dist/." "$out/"; rm -f "$out/og.jpg"
