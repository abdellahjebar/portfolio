#!/usr/bin/env bash
# Checks a served copy of the site (decisions 0040 and 0041): its pages answer, an unknown address is a real 404, the
# short address leads to English, a page without its final slash is redirected, and nothing tells search engines to leave
# the site out. With a second address, checks that it sends each page to the same page of the official site.
#
# A new version takes a little while to reach every server of the host, page by page: a wrong answer is asked again
# until the time for the whole check runs out (90 seconds, or LIVE_CHECK_SECONDS).
#   .github/scripts/check-live-site.sh <address without a final slash> [old address without a final slash]
set -euo pipefail

site="${1:?the address of the site}"
old="${2:-}"
official=https://abdellahjebar.pages.dev
deadline=$((SECONDS + ${LIVE_CHECK_SECONDS:-90}))
failed=0

# expect <address> <status> [where it must lead]
expect() {
  local address="$1" want="$2${3:+ $3}" got tries=0
  while true; do
    tries=$((tries + 1))
    got=$(curl --silent --output /dev/null --max-time 10 --write-out '%{http_code} %{redirect_url}' "$address" || true)
    got="${got% }"
    if [ "$got" = "$want" ] || [ "$SECONDS" -ge "$deadline" ]; then break; fi
    sleep 3
  done
  echo "$address: $got, expected $want (tries: $tries)"
  [ "$got" = "$want" ] || failed=1
}

expect "$site/" 301 "$site/en/"
expect "$site/en/" 200
expect "$site/fr/" 200
expect "$site/fr" 308 "$site/fr/"
expect "$site/fr/feed.xml" 200
expect "$site/og.png" 200
expect "$site/en/no-such-page/" 404

if [ -n "$old" ]; then
  expect "$old/" 301 "$official/"
  expect "$old/en/" 301 "$official/en/"
  expect "$old/fr/contact/" 301 "$official/fr/contact/"
fi

headers=$(curl --silent --head --max-time 10 "$site/en/" | tr -d '\r')
if grep -qi '^x-robots-tag:.*noindex' <<<"$headers"; then
  echo "A header tells search engines to leave the site out."
  failed=1
fi

exit "$failed"
