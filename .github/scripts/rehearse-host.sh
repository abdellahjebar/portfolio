#!/usr/bin/env bash
# Serves the built site and the old address with the host's own engine, on this machine, and runs on them the check made
# after a deployment (decision 0041). Sends nothing and needs no account. Run `npm run build` first. On Windows, Smart
# App Control may block the engine: use a Linux container.
#   npm run check:host
set -euo pipefail

export WRANGLER_SEND_METRICS=false WRANGLER_HIDE_BANNER=true CLOUDFLARE_CF_FETCH_ENABLED=false
logs=$(mktemp -d)

# Each engine starts programs of its own: with job control, each gets a process group, and the whole group is stopped.
set -m
stop() {
  for group in $(jobs -p); do kill -- "-$group" 2>/dev/null || true; done
}
trap stop EXIT

# ready <log>: waits until the engine says it listens. One engine at a time: started together, they pick the same
# internal port and one of them stops.
ready() {
  for _ in $(seq 1 60); do
    if grep -q 'Ready on' "$1"; then return; fi
    sleep 1
  done
  cat "$1"
  exit 1
}

npx --no-install wrangler pages dev out --ip 127.0.0.1 --port 8788 >"$logs/site.log" 2>&1 &
ready "$logs/site.log"
npx --no-install wrangler dev --config hosting/old-address/wrangler.jsonc --ip 127.0.0.1 --port 8789 >"$logs/old.log" 2>&1 &
ready "$logs/old.log"

if ! LIVE_CHECK_SECONDS=60 bash .github/scripts/check-live-site.sh http://127.0.0.1:8788 http://127.0.0.1:8789; then
  tail -n 30 "$logs"/*.log
  exit 1
fi
