#!/bin/sh
# Bundles Velocity Isle into public/velocity-isle. Run from the repository root: npm run build:velocity-isle
set -e
cd "$(dirname "$0")"
OUT=../../public/velocity-isle
rm -rf $OUT/game && mkdir -p $OUT
../../node_modules/.bin/esbuild src/main.js --bundle --splitting --format=esm --minify --target=es2022 --outdir=$OUT/game \
  --entry-names=[name] --chunk-names=[name]-[hash] --alias:three=./vendor/three.module.js --alias:three/addons=./vendor/addons --legal-comments=none
../../node_modules/.bin/esbuild style.css --minify --outfile=$OUT/style.css --allow-overwrite
cp index.html $OUT/index.html
