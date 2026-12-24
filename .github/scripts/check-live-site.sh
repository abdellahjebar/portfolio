#!/usr/bin/env bash
# Checks a served copy of the site (decision 0040): its pages answer, an unknown address is a real 404, a page without
# its final slash is redirected, and search engines are told not to list the free address.
#   .github/scripts/check-live-site.sh <address without a final slash>
set -euo pipefail

site="${1:?the address of the site}"
failed=0

# A new version takes a few seconds to reach every server of the host.
curl --silent --fail --output /dev/null --max-time 10 --retry 10 --retry-delay 3 --retry-all-errors "$site/en/"

expect() {
  local path="$1" want="$2" got
  got=$(curl --silent --output /dev/null --max-time 10 --write-out '%{http_code}' "$site$path" || true)
  echo "$path: $got, expected $want"
  [ "$got" = "$want" ] || failed=1
}

expect / 200
expect /en/ 200
expect /fr/ 200
expect /fr 307
expect /fr/feed.xml 200
expect /og.png 200
expect /en/no-such-page/ 404

headers=$(curl --silent --head --max-time 10 "$site/en/" | tr -d '\r')
if [[ "$site" == *.workers.dev ]] && ! grep -qi '^x-robots-tag:.*noindex' <<<"$headers"; then
  echo "The free address does not tell search engines to leave it out."
  failed=1
fi

exit "$failed"
