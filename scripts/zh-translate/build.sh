#!/bin/sh
# Builds the plugin into the vault's .obsidian/plugins/zh-translate/
set -e
cd "$(dirname "$0")"
OUT=../../.obsidian/plugins/zh-translate
mkdir -p "$OUT"
npx --yes esbuild@0.25 plugin.js --bundle --platform=node --format=cjs \
  --external:obsidian --external:@codemirror/state --external:@codemirror/view \
  --outfile="$OUT/main.js"
cp manifest.json styles.css "$OUT/"
echo "Built to $OUT"
