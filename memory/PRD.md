# JasaGo — Landing Page PRD

## Original Problem Statement
Build a single-page, anchor-navigation, editorial premium landing page in Bahasa Indonesia for JasaGo — a managed home services marketplace in Medan, Indonesia. Storytelling tone, warm blue palette (#0C4FAB primary), Plus Jakarta Sans + Inter typography, mobile-first, server-rendered feel.

## Architecture
- React 19 + React Router 7 + Tailwind + shadcn/ui + lucide-react + framer-motion (installed, not yet used).
- Single-page landing at `/` with anchor sections (Hero, Cara Kerja, Layanan, Kenapa JasaGo, Tentang, Nilai Kami, Jadi Mitra, Cerita, FAQ, Footer/Kontak).
- Placeholder routes: `/ajukan`, `/daftar-teknisi`, `/privasi`, `/syarat`.
- Reveal-on-scroll via `IntersectionObserver` toggling `.jg-fade.in` (in `index.css`).

## User Personas
- **Customer (rumah/usaha):** wants easy, trustworthy home services with transparent pricing and safe payment.
- **Teknisi/Mitra:** wants steady orders, guaranteed payment, and no haggling.

## Core Requirements (Static)
- Strict brand palette: #0C4FAB / #19507E / #3686E1 / #648ADA / #5165AF / #F6F8FC / #DCE6F4.
- Typography: Plus Jakarta Sans (display) + Inter (body); tabular-nums for prices.
- Bahasa Indonesia only; sentence case; short, human, slightly poetic headlines.
- Trust-first messaging (verified technicians, transparent pricing, escrow payment, completion guarantee).
- Accessibility: focus visible, aria on accordion, 44px+ touch targets, lang="id".
- SEO: meta title, description, OG tags.

## Implemented (2025)
- Sticky transparent→solid navbar with mobile hamburger.
- Emotional Hero with dual CTA, trust strip, floating price chip, gradient panel.
- Cara Kerja (4 numbered step cards with hover lift).
- Layanan grid (6 categories) → linked to `/ajukan?kategori=<slug>`.
- Kenapa JasaGo (4 trust pillars, sticky heading layout).
- Editorial Tentang section with narrative + closing tagline.
- Nilai Kami (5 values with gradient underline).
- Jadi Mitra recruitment banner (deep-blue gradient, empowering tone).
- Social Proof (metrics strip + 3 testimonials with 5-star rating).
- FAQ accordion (5 items, shadcn Accordion type=single).
- Footer with final CTA, brand, nav, services, contact + Layanan Pengaduan Konsumen.
- Placeholder pages for /ajukan, /daftar-teknisi, /privasi, /syarat.
- All interactive elements have unique kebab-case data-testid.
- 100% pass on 15 frontend test scenarios (iteration_1).

## Backlog (P1 / P2)
- **P1:** Functional "Ajukan jasa" multi-step form (kategori → detail masalah → alamat → jadwal) that POSTs to backend + WhatsApp handoff.
- **P1:** Mitra teknisi registration form with document upload.
- **P2:** Real testimonials with photos + logos of partner brands.
- **P2:** Interactive price estimator per service category (based on scope).
- **P2:** i18n scaffold if English variant is needed.
- **P2:** Blog / "Panduan Rumah" editorial section for SEO.
- **P2:** WhatsApp float button + live chat.
