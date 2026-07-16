import re
import html
from pathlib import Path

t = Path("public/images/raw/mpd-page.html").read_text(encoding="utf-8")
idx = t.lower().find("documents and information")
chunk = t[idx : idx + 35000]
rows = re.findall(r"<tr[^>]*>(.*?)</tr>", chunk, re.I | re.S)
print("rows found", len(rows))
for i, r in enumerate(rows[:25]):
    cells = re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", r, re.I | re.S)
    texts = []
    href = None
    for c in cells:
        a = re.search(r'href=["\']([^"\']+)["\']', c)
        if a:
            href = html.unescape(a.group(1))
        txt = re.sub(r"<[^>]+>", " ", c)
        txt = re.sub(r"\s+", " ", txt).strip()
        if txt:
            texts.append(txt)
    print(i, "|", " | ".join(texts[:3]), "|", href)

# OCR-ish: try pymupdf text + simple keyword search on images via file size notes
print("\n--- Identify via OCR (tesseract if available) or image text ---")
try:
    import pytesseract
    from PIL import Image

    for name in [
        "fire-safety-src.jpeg",
        "building-safety-src.jpeg",
        "building-pdf.pdf",
        "water-health.jpeg",
        "sexual-harassment.pdf",
    ]:
        p = Path("public/images/raw/mpd-downloads") / name
        print("\n###", name)
        if p.suffix.lower() == ".pdf":
            import fitz

            doc = fitz.open(p)
            pix = doc[0].get_pixmap(matrix=fitz.Matrix(2, 2))
            img_path = Path("public/images/raw/pdf-previews") / f"_ocr_{name}.png"
            pix.save(img_path)
            doc.close()
            text = pytesseract.image_to_string(Image.open(img_path))
        else:
            text = pytesseract.image_to_string(Image.open(p))
        print(text[:500].replace("\n", " | "))
except Exception as e:
    print("OCR unavailable:", e)
    # Fallback: print first bytes / use fitz text
    import fitz

    for name in [
        "fire-safety-src.jpeg",
        "building-safety-src.jpeg",
        "building-pdf.pdf",
        "water-health.jpeg",
        "sexual-harassment.pdf",
        "deo-certificate.pdf",
    ]:
        p = Path("public/images/raw/mpd-downloads") / name
        print("\n###", name, p.stat().st_size)
        try:
            doc = fitz.open(p)
            print("pages", len(doc), "text:", (doc[0].get_text() or "")[:300].replace("\n", " | "))
            doc.close()
        except Exception as err:
            print("open fail", err)
