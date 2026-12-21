#!/usr/bin/env bash
# Merges a pull request the way ADR 0007 says: merge commit, GitHub's standard title, a neutral body.
# The body must not repeat the pull request title: release-please reads commit bodies too, and the change would
# appear twice in the changelog. The branch is deleted by the repository setting.
#
# main requires branches to be up to date: a pull request behind main is first updated (a merge of main into
# the branch, as the history keeps merges), then its required checks run again on the result before merging.
#   .github/scripts/merge-pr.sh 42
set -euo pipefail

number="${1:?usage: merge-pr.sh <pull request number>}"

state=$(gh pr view "$number" --json mergeStateStatus --jq .mergeStateStatus)
if [ "$state" = "BEHIND" ]; then
  echo "Pull request #$number is behind main: updating it, then waiting for its required checks."
  gh pr update-branch "$number"
  # Let GitHub register the new commit and start its checks before watching them.
  sleep 20
  gh pr checks "$number" --required --watch --fail-fast
fi

gh pr merge "$number" --merge --body "Pull request #$number"
