#!/bin/sh
# usage: build.sh <felt-and-brass checkout> <output folder>
# Applies our changes (felt-and-brass.patch) once, builds, and copies the playable page only.
set -e
here=$(cd "$(dirname "$0")" && pwd); src=$(cd "$1" && pwd); mkdir -p "$2"; out=$(cd "$2" && pwd)
git -C "$src" apply --reverse --check "$here/felt-and-brass.patch" 2>/dev/null || git -C "$src" apply "$here/felt-and-brass.patch"
[ -d "$src/node_modules" ] || (cd "$src" && npm ci --ignore-scripts --no-audit --no-fund)
(cd "$src" && npm run build)
rm -rf "$out"/*; cp -r "$src/dist/." "$out/"
