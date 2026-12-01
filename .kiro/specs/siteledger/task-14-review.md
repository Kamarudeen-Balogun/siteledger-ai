# Task 14 review — SEO and link-preview work (head 5ac9efb, main)

**1 December 2026.** The eight public pages passed the link-preview checks. Three account routes inherit the layout's indexing directive despite being excluded from crawling under `/account`.

The review covers `lib/seo.ts`, `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, `public/og-image.png` and per-page metadata on `/`, `/about`, `/help`, `/contact`, `/privacy`, `/terms`, `/reports/demo` and `/log/demo` at commit `5ac9efb`.

## What was checked, and the result

1. **Per-page OG title/description/URL vs page content — no mismatches.**
   - All eight pages build metadata through `pageMetadata()` in `lib/seo.ts` with a per-page `title`, `description`, and `path`, so every page's `og:url` and canonical match its own route.
   - `/reports/demo`: title/description are generated from the actual demo snapshot (`demoReport`). Verified project name "4-Bedroom Duplex, Lekki Phase 1, Lagos", date 6 Nov 2026, 7 costing items, and item costs summing to ₦1,495,300 — the metadata total, the page-rendered rows, and the OG image alt text all agree. Signatures (Musa Bello foreman, Engr. Tola Adeyemi PM) match the page's signature block.
   - `/log/demo`: description figures (12 locked reports, 1 amendment, ₦14,360,800) recomputed from `demoLog.entries` — exact match.
   - `/contact` links to codeflowx.dev / the builder's GitHub, consistent with the page body; no invented contact details.

2. **og:image / twitter:card / canonical — all present on every reviewed page.**
   - `pageMetadata()` always emits `alternates.canonical`, full `openGraph` (incl. `og:image`), and `twitter: "summary_large_image"` with an image. `app/layout.tsx` sets `metadataBase` (so the relative `/og-image.png` resolves absolutely), site-wide OG/Twitter tags, and `robots: index, follow`.

3. **`og-image.png` — correct.** Exists at `public/og-image.png` (34,412 bytes), measured 1200×630 PNG, referenced via the single `OG_IMAGE` constant on every page including the root layout. Alt text figures (₦1,495,300) match the demo report data.

4. **Sitemap and crawler directives.** The sitemap lists `/`, `/reports/demo`, `/log/demo`, `/about`, `/help`, `/contact`, `/privacy` and `/terms`. `robots.txt` disallows `/account`, `/projects`, `/today`, `/confirm`, `/invite`, `/trial`, `/api` and `/shared`. The private routes outside those prefixes (`/reports`, `/reports/[id]` and `/log/[id]`) set `noindex` in their page metadata. Both demo routes remain crawlable. `/account/confirm`, `/account/recover` and `/account/feedback` lack page-level `noindex` and inherit `index, follow` in the signed-out production responses. All three are covered by the `/account` disallow rule and are absent from the sitemap.

5. **Metadata vs real content figures — consistent.** The public page descriptions include ₦1,495,300 (`/reports/demo`) and ₦14,360,800 (`/log/demo`). Both totals were recomputed from the demo data and match what the pages render.

## Home page canonical

The layout and home page source differ on the trailing slash. The deployed home page emits a single canonical and one `og:url`, both `https://siteledger-ai.vercel.app`.

## Verdict

All eight sitemap pages returned one canonical, matching `og:url`, Open Graph metadata and a Twitter large-image card. The shared image returned HTTP 200 as a 1200×630 PNG. Account-route indexing directives are the follow-up from this review.

*Kiro reviewed commit `5ac9efb` on 1 December 2026. Codex checked the production HTML, sitemap, crawler rules and image, and corrected the account-route finding before publication.*
