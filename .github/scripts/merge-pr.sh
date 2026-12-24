#!/usr/bin/env bash
# Merges a pull request the way ADR 0007 says: merge commit, GitHub's standard title, a neutral body.
# The body must not repeat the pull request title: release-please reads commit bodies too, and the change would
# appear twice in the changelog. The branch is deleted by the repository setting.
#
# main requires branches to be up to date: a pull request behind main is first updated (a merge of main into
# the branch, as the history keeps merges). GitHub then merges it by itself once its required checks pass on the
# result (auto-merge, decision 0039), at once if they already have. If main moves in the meantime, the pull request
# waits: run this again. To change one's mind: gh pr merge <number> --disable-auto.
#   .github/scripts/merge-pr.sh 42
set -euo pipefail

number="${1:?usage: merge-pr.sh <pull request number>}"

# The commits are compared directly: GitHub works out "behind" for a pull request a moment later, so just after another
# merge it could still answer that all is well, and this one would wait for nothing.
head=$(gh pr view "$number" --json headRefOid --jq .headRefOid)
behind=$(gh api "repos/{owner}/{repo}/compare/main...$head" --jq .behind_by)
if [ "$behind" -gt 0 ]; then
  echo "Pull request #$number is behind main (commits: $behind): updating it."
  gh pr update-branch "$number"
fi

gh pr merge "$number" --auto --merge --body "Pull request #$number"
gh pr view "$number" --json state,autoMergeRequest \
  --jq 'if .state == "MERGED" then "Merged." elif .autoMergeRequest then "Will merge once its checks pass." else "Not merged: " + .state end'
