#!/usr/bin/env bash
# Extract images from Eva's original PDF wireframes
set -euo pipefail

if [ -n "${BUILD_WORKSPACE_DIRECTORY:-}" ]; then
  DIR="$BUILD_WORKSPACE_DIRECTORY"
else
  DIR="$(cd "$(dirname "$0")/.." && pwd)"
fi

PDF="$DIR/prosjekt run cake run.pdf"
OUTDIR="$DIR/images"

if [ ! -f "$PDF" ]; then
  echo "Error: PDF not found at: $PDF"
  exit 1
fi

mkdir -p "$OUTDIR"

if command -v pdftoppm &>/dev/null; then
  echo "Extracting pages from Eva's PDF..."
  pdftoppm -png -r 200 "$PDF" "$OUTDIR/page"
  echo "Done! Images saved to $OUTDIR/"
  ls "$OUTDIR"/page-*.png
elif command -v python3 &>/dev/null; then
  echo "pdftoppm not found. Install poppler-utils:"
  echo "  Mac: brew install poppler"
  echo "  Linux: sudo apt install poppler-utils"
  exit 1
else
  echo "Need pdftoppm (from poppler-utils) to extract PDF images."
  exit 1
fi
