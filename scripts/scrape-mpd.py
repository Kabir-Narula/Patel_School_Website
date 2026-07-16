import urllib.request
import re
import html
from pathlib import Path

url = "https://patelpublic.com/mendatory-public-disclosure/"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
html_text = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
Path("public/images/raw/mpd-page.html").write_text(html_text, encoding="utf-8")

links = re.findall(r'href=["\']([^"\']+)["\']', html_text)
uploads = [html.unescape(l) for l in links if "wp-content/uploads" in l or l.lower().endswith(".pdf")]
print("upload/pdf links:", len(uploads))
for l in uploads:
    print(l)

# Map nearby label text to hrefs in table cells
# Look for Download Link anchors with preceding document titles
pattern = re.compile(
    r"(COPIES OF|COPY OF|FEE STRUCTURE|ANNUAL ACADEMIC|LIST OF|LAST THREE|SEXUAL|MANDATORY CBSE)[^<]{0,200}</td>\s*<td[^>]*>\s*<a[^>]+href=[\"']([^\"']+)[\"']",
    re.I,
)
print("\nLabel -> URL pairs:")
for m in pattern.finditer(html_text):
    label = re.sub(r"\s+", " ", m.group(1)).strip()
    print(f"{label} -> {html.unescape(m.group(2))}")

# Broader: all <a>Download</a> with surrounding text
print("\nAll download anchors with context:")
for m in re.finditer(r".{0,120}<a[^>]+href=[\"']([^\"']+)[\"'][^>]*>\s*Download[^<]*</a>", html_text, re.I):
    ctx = re.sub(r"<[^>]+>", " ", m.group(0))
    ctx = re.sub(r"\s+", " ", ctx).strip()[-160:]
    print(ctx, "=>", html.unescape(m.group(1)))
