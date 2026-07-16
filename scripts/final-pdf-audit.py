"""Final protocol: identify every document PDF by rendering + OCR/keywords."""
from pathlib import Path
import fitz
import re
import shutil

DOCS = Path("public/documents")
PREV = Path("public/images/raw/pdf-previews/final")
PREV.mkdir(parents=True, exist_ok=True)

# Expected document identity keywords (any match = pass for that label)
EXPECT = {
    "affiliation-letter.pdf": ["affiliation", "oasis", "saras", "1630097", "cbse"],
    "societies-registration.pdf": ["societ", "trust", "registration", "memorandum", "patel memorial"],
    "noc.pdf": ["no objection", "noc", "objection"],
    "recognition-certificate.pdf": ["recognition", "rte", "right to education"],
    "building-safety.pdf": ["building", "pwd", "safety", "executive engineer", "brick"],
    "building-safety-scan.pdf": ["building", "pwd", "safety", "executive engineer"],
    "fire-safety.pdf": ["fire safety", "fire and emergency", "pbip-(fire)", "firefighting", "punjab fire"],
    "deo-certificate.pdf": ["appendix", "district education", "deo", "extension"],
    "water-health-sanitation.pdf": ["water", "health", "sanitation", "hygiene", "potable"],
    "fee-structure-2026-27.pdf": ["fee", "2026", "tuition", "nursery"],
    "fee-structure-scanned.pdf": ["fee", "2026", "tuition"],
    "book-list-2026-27.pdf": ["book list", "session", "nursery", "publication"],
    "management-committee.pdf": ["management", "committee", "smc", "office bearer", "president"],
    "pta-members.pdf": ["pta", "parent", "teacher", "association"],
    "sexual-harassment-committee.pdf": ["sexual harassment", "harassment committee"],
    "mandatory-public-disclosure.pdf": ["mandatory", "disclosure", "appendix", "saras"],
}

# Must NOT appear for fire safety
FIRE_FORBIDDEN = ["sexual harassment"]


def page_text(doc, max_pages=2):
    parts = []
    for i in range(min(len(doc), max_pages)):
        parts.append(doc[i].get_text() or "")
    return "\n".join(parts).lower()


def render_preview(path: Path, name: str):
    doc = fitz.open(path)
    pix = doc[0].get_pixmap(matrix=fitz.Matrix(1.1, 1.1))
    out = PREV / f"{name}.jpg"
    pix.save(out)
    doc.close()
    return out


def main():
    report = []
    pdfs = sorted([p for p in DOCS.glob("*.pdf")])
    print(f"Found {len(pdfs)} PDFs\n")
    for pdf in pdfs:
        name = pdf.name
        size_kb = pdf.stat().st_size // 1024
        try:
            doc = fitz.open(pdf)
            pages = len(doc)
            text = page_text(doc)
            # For image-only, try OCR via pymupdf optional - skip if empty
            if len(text.strip()) < 20:
                # extract embedded image and note image-only
                text_note = "(image-only scan — verify via preview)"
            else:
                text_note = text[:280].replace("\n", " | ")
            preview = render_preview(pdf, name.replace(".pdf", ""))
            doc.close()

            expected = EXPECT.get(name)
            status = "UNLISTED"
            detail = ""
            if expected:
                hits = [k for k in expected if k in text]
                if text.strip() and len(text.strip()) >= 20:
                    if name == "fire-safety.pdf" and any(f in text for f in FIRE_FORBIDDEN):
                        status = "FAIL"
                        detail = "contains sexual harassment text"
                    elif hits:
                        status = "PASS"
                        detail = f"matched: {hits}"
                    else:
                        status = "REVIEW"
                        detail = "text present but no expected keywords"
                else:
                    status = "REVIEW"
                    detail = "image-only — open preview"
            report.append((status, name, pages, size_kb, detail, text_note, str(preview)))
            print(f"[{status}] {name} | {pages}p | {size_kb}KB | {detail}")
            if text_note and not text_note.startswith("("):
                print(f"         {text_note[:120]}...")
        except Exception as e:
            print(f"[ERROR] {name}: {e}")
            report.append(("ERROR", name, 0, size_kb, str(e), "", ""))

    # Write markdown report
    lines = ["# PDF Audit Report\n"]
    for status, name, pages, size_kb, detail, text_note, preview in report:
        lines.append(f"## {name}\n- status: **{status}**\n- pages: {pages}\n- size: {size_kb} KB\n- detail: {detail}\n- preview: `{preview}`\n")
    Path("public/images/raw/pdf-audit-report.md").write_text("\n".join(lines), encoding="utf-8")
    print("\nWrote public/images/raw/pdf-audit-report.md")


if __name__ == "__main__":
    main()
