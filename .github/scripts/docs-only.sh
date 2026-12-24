#!/usr/bin/env bash
# Says whether a pull request changes documentation only (decision 0039): Markdown files at the root or anything under
# docs/. The site is built from neither, so its browser tests have nothing to find there. Prints "true" or "false".
#
# On a pull request, GitHub checks out the merge of the branch into main: its first parent is main, so the
# difference is exactly what the pull request changes. Needs a checkout with fetch-depth: 2.
#   .github/scripts/docs-only.sh [base] [head]
set -euo pipefail

base="${1:-HEAD^1}"
head="${2:-HEAD}"

# Without renames, a file moved out of src/ still shows as a change in src/.
files=$(git diff --no-renames --name-only "$base" "$head")
if [ -z "$files" ] || grep -qvE '^(docs/.*|[^/]+\.md)$' <<<"$files"; then
  echo false
else
  echo true
fi
