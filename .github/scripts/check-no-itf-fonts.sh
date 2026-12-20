#!/usr/bin/env bash
# Fails if a font under the ITF licence (Satoshi, Zodiak) is tracked by git. The licence allows serving these
# fonts from the site but not publishing the files in a public repository (README, Fonts).
set -euo pipefail

found=$(git ls-files | grep -iE '(satoshi|zodiak)[^/]*\.(woff2?|ttf|otf|eot)$' || true)
if [ -n "$found" ]; then
  echo "Font files under the ITF licence must not be committed:"
  echo "$found"
  exit 1
fi
echo "No font file under the ITF licence is tracked."
