#!/usr/bin/env bash
# Builds both packages into dist/:
#   google-country-switcher-firefox.zip   Firefox (Manifest V2)
#   google-country-switcher-chromium.zip  Chrome and Edge (Manifest V3)
# The popup (popup.html, popup.js, countries.js) is shared; each browser has
# its own manifest and background script.
set -euo pipefail
cd "$(dirname "$0")"

SHARED="popup.html popup.js countries.js"
rm -rf dist
mkdir -p dist/firefox dist/chromium

cp manifest.json background.js icon.svg $SHARED dist/firefox/
cp chromium/manifest.json chromium/background.js $SHARED dist/chromium/
cp -r chromium/icons dist/chromium/

# Zip the contents of each folder, not the folder itself
(cd dist/firefox && zip -qrX ../google-country-switcher-firefox.zip .)
(cd dist/chromium && zip -qrX ../google-country-switcher-chromium.zip .)

echo "Built:"
ls -1 dist/*.zip
