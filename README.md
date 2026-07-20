# Patel Public School — Official Website

Modern rebuild of [patelpublic.com](https://patelpublic.com/) for Patel Public School, Rajpura (CBSE Affiliation No. 1630097).

**Stack:** Astro 5 · Tailwind CSS v4 · TypeScript · static output (no backend / no database)

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output → dist/
npm run preview  # preview the production build
```

## What's included

| Page | Purpose |
|---|---|
| `/` | Home — proof-first hero, results, streams, facilities, news, CTA |
| `/admissions` | 4-step process + enquiry form |
| `/academics` | Nursery–XII journey, streams, board results, toppers |
| `/life` | Facilities, gallery, kindergarten |
| `/about` | Vision, principal, faculty, office bearers |
| `/parents` | Fee / book list / calendar downloads + CBSE MPD tables |
| `/contact` | Contact form + map + phones |
| `/404` | Helpful not-found page |

## Adding school documents (PDFs)

Drop official files into `public/documents/` using these names:

- `fee-structure-2026-27.pdf`
- `book-list-2026-27.pdf`
- `mandatory-public-disclosure.pdf` (plus the supporting certificate PDFs linked from `/disclosure`)
- Optional per-class: `book-list-nursery.pdf`, `book-list-class-1.pdf`, …

The session calendar is an image, not a PDF — replace `public/images/calendar/cal-2026-27.jpg` (and regenerate the matching `.webp`) to update the `/calendar` page.

No code change required — replace the file and redeploy.

## Connecting the enquiry form

The form uses [Web3Forms](https://web3forms.com/) (free email delivery, no backend).

1. Create a free access key at web3forms.com (point it at `rajpura_pps@yahoo.co.in`).
2. Replace `YOUR_WEB3FORMS_ACCESS_KEY` in `src/components/EnquiryForm.astro`.

Until then, the form shows a clear fallback message with phone/email.

## Updating school content

Edit `src/data/school.ts` — results, toppers, faculty counts, contact info, news, etc. All pages read from this single file.

## Design direction

Proof-first editorial: deep academic navy + warm marigold + cream paper, Fraunces display + Inter body, WCAG-minded contrast, SEO meta + Open Graph + `School` JSON-LD schema, zero JS by default (tiny islands for menu + form only).
