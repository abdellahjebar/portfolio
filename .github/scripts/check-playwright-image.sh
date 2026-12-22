#!/usr/bin/env bash
# Fails if the Playwright image of the site workflow is not the version of @playwright/test in package.json: the
# tests would look for browsers the image does not have. When Dependabot updates @playwright/test, update the image's
# tag and digest in .github/workflows/site.yml in the same pull request.
set -euo pipefail

package=$(node -p "require('./package.json').devDependencies['@playwright/test']")
image=$(grep -oE 'mcr\.microsoft\.com/playwright:v[0-9]+\.[0-9]+\.[0-9]+' .github/workflows/site.yml | head -1 | sed 's/.*:v//')
if [ "$package" != "$image" ]; then
  echo "@playwright/test is $package but the workflow's image is v$image: update the image in .github/workflows/site.yml."
  exit 1
fi
echo "The image follows @playwright/test $package."
