#!/usr/bin/env bash
# Deploy the site to Cloudflare Workers (https://www.coupon-moa.workers.dev).
# Needs a Cloudflare API token for api.cloudflare.com (in Claude's environment the proxy adds it).
set -euo pipefail
cd "$(dirname "$0")/.."
ACCOUNT=e01fb3dc04aba900f0fa43a3a81bdb40
SCRIPT=www
KV_CLICKS=567134f17af74e4ea21e392c016afd6c   # KV namespace "coupon-moa-clicks" (tap counts)
python3 -I scripts/check_data.py data.json
python3 -I scripts/build_worker.py
curl -sf -X PUT "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT/workers/scripts/$SCRIPT" \
  -F "metadata={\"main_module\":\"worker.js\",\"compatibility_date\":\"2026-12-01\",\"bindings\":[{\"type\":\"kv_namespace\",\"name\":\"CLICKS\",\"namespace_id\":\"$KV_CLICKS\"}]};type=application/json" \
  -F "worker.js=@dist/worker.js;type=application/javascript+module" > /dev/null
curl -sf -X POST "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT/workers/scripts/$SCRIPT/subdomain" \
  -H 'Content-Type: application/json' --data '{"enabled":true,"previews_enabled":false}' > /dev/null
echo "deployed: https://$SCRIPT.coupon-moa.workers.dev"
