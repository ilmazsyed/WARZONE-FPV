#!/bin/sh
# usage: build.sh <akiyama-line checkout> <output folder>    (needs node, and typescript from this repository)
# Copies only what the game loads, puts the text in English and adds the phone layout.
set -e
H=$(cd "$(dirname "$0")" && pwd); IN=$(cd "$1" && pwd); mkdir -p "$2"; OUT=$(cd "$2" && pwd)
mkdir -p "$OUT/assets/keyart" "$OUT/assets/posters" "$OUT/assets/models/game" "$OUT/assets/textures" "$OUT/assets/audio"
cp -r "$IN/index.html" "$IN/css" "$IN/src" "$IN/vendor" "$OUT/"
cp "$IN"/assets/keyart/cover.jpg "$OUT/assets/keyart/"
cp "$IN"/assets/posters/*.webp "$OUT/assets/posters/"
cp "$IN"/assets/textures/*.webp "$OUT/assets/textures/"
cp "$IN"/assets/audio/akiyama_*.mp3 "$OUT/assets/audio/"
cp -r "$IN/assets/models/crowd" "$OUT/assets/models/"
cp "$IN"/assets/models/game/transperth_2car.glb "$OUT/assets/models/game/"
node "$H/translate.cjs" "$OUT" "$H/zh.txt" "$H/en.txt" "$H/../../node_modules/typescript"
node "$H/patch.cjs" "$OUT"
cp "$H/phone.css" "$OUT/css/phone.css"
cp "$H/phone.js" "$OUT/src/phone.js"
