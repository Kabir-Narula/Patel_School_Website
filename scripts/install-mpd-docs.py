"""Install correct certificate PDFs from verified MPD downloads."""
from pathlib import Path
import shutil
import fitz

RAW = Path("public/images/raw/mpd-downloads")
OUT = Path("public/documents")


def jpeg_to_pdf(jpeg: Path, pdf: Path):
    doc = fitz.open()
    img = fitz.open(jpeg)
    rect = img[0].rect
    # Fit to A4-ish if huge; keep aspect
    page = doc.new_page(width=rect.width, height=rect.height)
    page.insert_image(rect, filename=str(jpeg))
    doc.save(pdf, deflate=True)
    doc.close()
    img.close()
    print(f"OK {pdf.name} from {jpeg.name} ({pdf.stat().st_size // 1024} KB)")


def copy(src: Path, dest: Path):
    shutil.copy2(src, dest)
    print(f"OK {dest.name} copied ({dest.stat().st_size // 1024} KB)")


# Fire safety was WRONG (sexual harassment). Replace with real fire cert.
jpeg_to_pdf(RAW / "fire-safety-src.jpeg", OUT / "fire-safety.pdf")

# Building safety: keep verified PWD PDF; also store fresher jpeg scan as alt
copy(RAW / "building-pdf.pdf", OUT / "building-safety.pdf")
jpeg_to_pdf(RAW / "building-safety-src.jpeg", OUT / "building-safety-scan.pdf")

# Correctly label sexual harassment committee
copy(RAW / "sexual-harassment.pdf", OUT / "sexual-harassment-committee.pdf")

# DEO / management / PTA / affiliation / MPD / fees — refresh from live
copy(RAW / "deo-certificate.pdf", OUT / "deo-certificate.pdf")
copy(RAW / "management-committee.pdf", OUT / "management-committee.pdf")
copy(RAW / "pta-members.pdf", OUT / "pta-members.pdf")
copy(RAW / "affiliation-letter.pdf", OUT / "affiliation-letter.pdf")
copy(RAW / "mandatory-public-disclosure.pdf", OUT / "mandatory-public-disclosure.pdf")
copy(RAW / "fee-structure-scanned.pdf", OUT / "fee-structure-scanned.pdf")

# Missing MPD docs (JPEG → PDF)
jpeg_to_pdf(RAW / "societies-registration.jpeg", OUT / "societies-registration.pdf")
jpeg_to_pdf(RAW / "noc.jpeg", OUT / "noc.pdf")
jpeg_to_pdf(RAW / "recognition.jpeg", OUT / "recognition-certificate.pdf")
jpeg_to_pdf(RAW / "water-health.jpeg", OUT / "water-health-sanitation.pdf")

print("\nDocuments updated.")
