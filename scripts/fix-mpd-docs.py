"""Download MPD certificates from live site and convert to PDF where needed."""
import urllib.request
from pathlib import Path
import fitz  # pymupdf

BASE = "https://patelpublic.com"
OUT = Path("public/documents")
PREV = Path("public/images/raw/pdf-previews")
PREV.mkdir(parents=True, exist_ok=True)

FILES = {
    "affiliation-letter.pdf": "/wp-content/uploads/2026/05/affilation-scanned.pdf",
    "societies-registration.jpeg": "/wp-content/uploads/2026/05/copies-of-societies-scanned.jpeg",
    "noc.jpeg": "/wp-content/uploads/2026/05/NO-OBJECTION-scanned.jpeg",
    "recognition.jpeg": "/wp-content/uploads/2026/05/Recor-Certificate-scanned.jpeg",
    "building-safety-src.jpeg": "/wp-content/uploads/2026/05/building-saftey-scannned.jpeg",
    "building-pdf.pdf": "/wp-content/uploads/2025/03/building.pdf",
    "fire-safety-src.jpeg": "/wp-content/uploads/2026/05/fire-saftey-scanned.jpeg",
    "deo-certificate.pdf": "/wp-content/uploads/2024/05/deo-certificate.pdf",
    "water-health.jpeg": "/wp-content/uploads/2026/05/water-saftey.jpeg",
    "management-committee.pdf": "/wp-content/uploads/2026/05/mgmt-commitee.pdf",
    "pta-members.pdf": "/wp-content/uploads/2026/05/PTA.pdf",
    "sexual-harassment.pdf": "/wp-content/uploads/2025/03/PATEL-PUBLIC-SCHOOL.pdf",
    "mandatory-public-disclosure.pdf": "/wp-content/uploads/2026/05/Mandatory-Disclosure-Details-_-SARAS-7.0.pdf",
    "fee-structure-scanned.pdf": "/wp-content/uploads/2026/05/fee-structure-scanned.pdf",
}

RAW = Path("public/images/raw/mpd-downloads")
RAW.mkdir(parents=True, exist_ok=True)


def fetch(rel: str, dest: Path):
    url = BASE + rel
    print(f"GET {url}")
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    data = urllib.request.urlopen(req, timeout=120).read()
    dest.write_bytes(data)
    print(f"  -> {dest} ({len(data)} bytes)")


def jpeg_to_pdf(jpeg: Path, pdf: Path):
    doc = fitz.open()
    img = fitz.open(jpeg)
    rect = img[0].rect
    page = doc.new_page(width=rect.width, height=rect.height)
    page.insert_image(rect, filename=str(jpeg))
    doc.save(pdf)
    doc.close()
    img.close()
    print(f"  PDF {pdf}")


def preview(pdf_or_img: Path, name: str):
    out = PREV / f"{name}.jpg"
    if pdf_or_img.suffix.lower() in {".jpg", ".jpeg", ".png"}:
        # copy/convert via fitz
        doc = fitz.open(pdf_or_img)
        pix = doc[0].get_pixmap(matrix=fitz.Matrix(0.8, 0.8))
        pix.save(out)
        doc.close()
    else:
        doc = fitz.open(pdf_or_img)
        pix = doc[0].get_pixmap(matrix=fitz.Matrix(1.0, 1.0))
        pix.save(out)
        doc.close()
    print(f"  preview {out}")


for name, rel in FILES.items():
    dest = RAW / name
    try:
        fetch(rel, dest)
        preview(dest, name.replace(".", "_"))
    except Exception as e:
        print(f"FAIL {name}: {e}")

print("\nDone downloads.")
