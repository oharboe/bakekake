#!/usr/bin/env bash
# Deploy Run Cake Run to GitHub Pages
set -euo pipefail

if [ -n "${BUILD_WORKSPACE_DIRECTORY:-}" ]; then
  DIR="$BUILD_WORKSPACE_DIRECTORY"
else
  DIR="$(cd "$(dirname "$0")/.." && pwd)"
fi

cd "$DIR"

if ! git rev-parse --is-inside-work-tree &>/dev/null; then
  echo "Not a git repo. Initializing..."
  git init
  git add .
  git commit -m "Run Cake Run - by Eva (2019)"
fi

# Create or update gh-pages branch
if git show-ref --verify --quiet refs/heads/gh-pages; then
  git checkout gh-pages
  git merge main --no-edit || git merge master --no-edit
else
  git checkout -b gh-pages
fi

echo ""
echo "  🍰 Ready to deploy!"
echo "  Push to GitHub and enable Pages in repo Settings > Pages > Source: gh-pages"
echo ""
echo "  git remote add origin <your-repo-url>"
echo "  git push -u origin gh-pages"
echo ""

git checkout - 2>/dev/null || true
