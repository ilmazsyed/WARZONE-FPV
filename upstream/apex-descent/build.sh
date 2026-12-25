#!/bin/sh
# usage: build.sh <apex-descent checkout> <output folder>
# Applies our changes (apex-descent.patch) once, builds, and copies the playable page only.
set -e
here=$(cd "$(dirname "$0")" && pwd); src=$(cd "$1" && pwd); mkdir -p "$2"; out=$(cd "$2" && pwd)
git -C "$src" apply --reverse --check "$here/apex-descent.patch" 2>/dev/null || git -C "$src" apply "$here/apex-descent.patch"
[ -d "$src/node_modules" ] || (cd "$src" && npm ci --ignore-scripts --no-audit --no-fund)
(cd "$src" && npx vite build)
# the workbench, its log and its screenshots belong to the project, not to the game
rm -rf "$out"/*; cp -r "$src/dist/." "$out/"; rm -rf "$out/loop" "$out/shots" "$out/workbench.html" "$out/progress.json"
