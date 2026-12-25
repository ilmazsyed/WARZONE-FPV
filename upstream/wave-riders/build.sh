#!/bin/sh
# usage: build.sh <wave-riders checkout> <output folder> <folder with baloo-2.woff2 and nunito.woff2>
# Builds the game page only (not the separate ocean explorer), with local fonts.
set -e
src=$(cd "$1" && pwd); out=$2; fonts=$3
sed -i "/explore: resolve/d" "$src/vite.config.js"
sed -i "s#^const FONT_HREF = .*#const FONT_HREF = './fonts/fonts.css';#" "$src/src/game/Hud.js"
sed -i -e 's# Made for kids, built on the ABYSSAL ocean\.##' -e 's#<title>[^<]*</title>#<title>Wave Riders</title>#' "$src/index.html"
[ -d "$src/node_modules" ] || (cd "$src" && npm ci --no-audit --no-fund)
(cd "$src" && npx vite build)
rm -rf "$out"; mkdir -p "$out/fonts"
cp -r "$src/dist/." "$out/"
cp "$fonts/baloo-2.woff2" "$fonts/nunito.woff2" "$out/fonts/"
cat > "$out/fonts/fonts.css" <<'C'
@font-face{font-family:"Baloo 2";src:url(baloo-2.woff2) format("woff2");font-weight:800;font-display:swap}
@font-face{font-family:Nunito;src:url(nunito.woff2) format("woff2");font-weight:200 1000;font-display:swap}
C
rm -rf "$out/social"
