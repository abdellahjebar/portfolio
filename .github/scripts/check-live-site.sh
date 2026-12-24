#!/usr/bin/env bash
# Checks a served copy of the site (decision 0040): its pages answer, an unknown address is a real 404, a page without
# its final slash is redirected, and nothing tells search engines to leave the site out.
#
# A new version takes a little while to reach every server of the host, page by page: a wrong answer is asked again
# until the time for the whole check runs out (90 seconds, or LIVE_CHECK_SECONDS).
#   .github/scripts/check-live-site.sh <address without a final slash>
set -euo pipefail

site="${1:?the address of the site}"
deadline=$((SECONDS + ${LIVE_CHECK_SECONDS:-90}))
failed=0

expect() {
  local path="$1" want="$2" got tries=0
  while true; do
    tries=$((tries + 1))
    got=$(curl --silent --output /dev/null --max-time 10 --write-out '%{http_code}' "$site$path" || true)
    if [ "$got" = "$want" ] || [ "$SECONDS" -ge "$deadline" ]; then break; fi
    sleep 3
  done
  echo "$path: $got, expected $want (tries: $tries)"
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
if grep -qi '^x-robots-tag:.*noindex' <<<"$headers"; then
  echo "A header tells search engines to leave the site out."
  failed=1
fi

exit "$failed"
