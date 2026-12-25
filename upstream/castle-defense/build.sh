#!/bin/sh
# usage: build.sh <castle-defense checkout> <output folder>
# Applies our changes (castle-defense.patch) once, builds, and copies the playable page only.
set -e
here=$(cd "$(dirname "$0")" && pwd); src=$(cd "$1" && pwd); mkdir -p "$2"; out=$(cd "$2" && pwd)
git -C "$src" apply --reverse --check "$here/castle-defense.patch" 2>/dev/null || git -C "$src" apply "$here/castle-defense.patch"
[ -d "$src/work/node_modules" ] || (cd "$src/work" && npm ci --ignore-scripts --no-audit --no-fund)
(cd "$src" && node work/build.mjs)
rm -rf "$out"/*; cp "$src/outputs/castle-defense.html" "$out/index.html"
