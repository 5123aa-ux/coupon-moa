"""Check data.json before it is pushed. Run: python3 -I scripts/check_data.py"""
import json, sys, re
from urllib.parse import urlparse

path = sys.argv[1] if len(sys.argv) > 1 else "data.json"
errors = []
try:
    d = json.load(open(path, encoding="utf-8"))
except Exception as e:
    sys.exit(f"FAIL: data.json is not valid JSON: {e}")

cats = {c.get("id") for c in d.get("categories", [])}
stores = d.get("stores", [])
if not stores:
    errors.append("no stores")
ids = set()
for s in stores:
    sid = s.get("id")
    if sid in ids:
        errors.append(f"duplicate store id {sid}")
    ids.add(sid)
    if s.get("cat") not in cats:
        errors.append(f"{sid}: unknown category {s.get('cat')}")
    for k in ("web", "aff"):
        u = s.get(k) or ""
        if u and urlparse(u).scheme != "https":
            errors.append(f"{sid}: {k} is not https")
    if not s.get("web"):
        errors.append(f"{sid}: no web link")
    if s.get("android") and not re.fullmatch(r"[\w.]+", s["android"]):
        errors.append(f"{sid}: bad android package")
date = re.compile(r"\d{4}-\d{2}-\d{2}")
for p in d.get("promos", []):
    pid = p.get("id")
    if p.get("store") not in ids:
        errors.append(f"promo {pid}: unknown store {p.get('store')}")
    if urlparse(p.get("url") or "").scheme != "https":
        errors.append(f"promo {pid}: url is not https")
    if p.get("basis", "official") not in ("official", "news"):
        errors.append(f"promo {pid}: basis must be official or news")
    if p.get("basis") == "news" and "http" not in (p.get("source") or ""):
        errors.append(f"promo {pid}: news basis needs article links in source")
    for k in ("start", "end"):
        if p.get(k) and not date.match(p[k]):
            errors.append(f"promo {pid}: {k} is not YYYY-MM-DD")
if errors:
    sys.exit("FAIL:\n" + "\n".join(errors))
print(f"OK: {len(stores)} stores, {len(d.get('promos', []))} promos")
