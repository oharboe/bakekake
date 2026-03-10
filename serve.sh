#!/usr/bin/env bash
# Serve the Run Cake Run PWA locally
set -euo pipefail

# Find the runfiles directory (works in both Bazel and direct execution)
if [ -n "${BUILD_WORKSPACE_DIRECTORY:-}" ]; then
  DIR="$BUILD_WORKSPACE_DIRECTORY"
elif [ -d "$0.runfiles/bakekake" ]; then
  DIR="$0.runfiles/bakekake"
else
  DIR="$(cd "$(dirname "$0")" && pwd)"
fi

PORT="${1:-8080}"
echo ""
echo "  🍰 Run Cake Run - by Eva (2019)"
echo "  ================================"
echo "  Serving at: http://localhost:${PORT}"
echo "  On your phone: http://$(hostname -I 2>/dev/null | awk '{print $1}' || echo 'your-ip'):${PORT}"
echo ""
echo "  To install on your phone:"
echo "  1. Open the URL above in Chrome/Safari"
echo "  2. Tap 'Add to Home Screen'"
echo "  3. Enjoy! 🎂"
echo ""

cd "$DIR"

# Try python3 first, then python
if command -v python3 &>/dev/null; then
  python3 -m http.server "$PORT"
elif command -v python &>/dev/null; then
  python -m http.server "$PORT"
else
  echo "Error: Python is required for the dev server."
  echo "Install Python or use any static file server to serve this directory."
  exit 1
fi
