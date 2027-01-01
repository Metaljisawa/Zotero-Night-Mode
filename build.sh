#!/bin/sh
# Construit zotero-night-mode.xpi, à installer via Outils > Plugins dans Zotero
set -e
cd "$(dirname "$0")"
rm -f zotero-night-mode.xpi
zip -qr zotero-night-mode.xpi manifest.json bootstrap.js icons LICENSE
echo "zotero-night-mode.xpi"
