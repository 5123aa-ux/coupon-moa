"""Show tap counts per mall/promotion for the last N days (default 7).
Run: python3 -I scripts/clicks.py [days]   (needs the Cloudflare token, which Claude's environment adds)"""
import json, sys, urllib.request
from collections import defaultdict
from datetime import datetime, timedelta, timezone

ACCOUNT = "e01fb3dc04aba900f0fa43a3a81bdb40"
NS = "567134f17af74e4ea21e392c016afd6c"
API = f"https://api.cloudflare.com/client/v4/accounts/{ACCOUNT}/storage/kv/namespaces/{NS}"
days = int(sys.argv[1]) if len(sys.argv) > 1 else 7

def get(url):
    req = urllib.request.Request(url, headers={"Authorization": "Bearer proxy-injected"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode()

today = datetime.now(timezone(timedelta(hours=9))).date()
totals = defaultdict(int)
for i in range(days):
    day = (today - timedelta(days=i)).isoformat()
    keys = json.loads(get(f"{API}/keys?prefix={day}|"))["result"]
    for k in keys:
        totals[k["name"].split("|", 1)[1]] += int(get(f"{API}/values/{urllib.request.quote(k['name'], safe='')}") or 0)
for k, v in sorted(totals.items(), key=lambda x: -x[1]):
    print(f"{v:6d}  {k}")
if not totals:
    print("no taps yet")
