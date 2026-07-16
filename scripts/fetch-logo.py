import urllib.request
import re
import html
from pathlib import Path

req = urllib.request.Request("https://patelpublic.com/", headers={"User-Agent": "Mozilla/5.0"})
html_t = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")

print("=== logo-like src ===")
for m in re.finditer(r'src=["\']([^"\']*(?:logo|cropped-new)[^"\']*)["\']', html_t, re.I):
    print(html.unescape(m.group(1)))

print("=== icons ===")
for m in re.finditer(r'(?:href|content)=["\']([^"\']+\.(?:png|jpg|jpeg|webp|svg|ico))["\']', html_t, re.I):
    u = html.unescape(m.group(1))
    if any(k in u.lower() for k in ["logo", "icon", "favicon", "apple", "cropped"]):
        print(u)

# Known from earlier scrape
candidates = [
    "https://patelpublic.com/wp-content/uploads/2023/02/cropped-new-logo-192x192.png",
    "https://patelpublic.com/wp-content/uploads/2023/02/cropped-new-logo-180x180.png",
    "https://patelpublic.com/wp-content/uploads/2023/02/cropped-new-logo-32x32.png",
    "https://patelpublic.com/wp-content/uploads/2023/02/new-logo.png",
    "https://patelpublic.com/wp-content/uploads/2023/02/logo.png",
]

out = Path("public/images/raw/logo-candidates")
out.mkdir(parents=True, exist_ok=True)
for url in candidates:
    try:
        r = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        data = urllib.request.urlopen(r, timeout=30).read()
        name = url.rstrip("/").split("/")[-1]
        (out / name).write_bytes(data)
        print(f"OK {name} {len(data)} bytes")
    except Exception as e:
        print(f"FAIL {url}: {e}")
