---
target: hero section (src/app/page.tsx)
total_score: 8
max_score: 8
na_heuristics: 1,2,3,5,6,7,9,10
p0_count: 0
p1_count: 0
timestamp: 2026-08-09T19-19-42Z
slug: src-app-page-tsx-hero
---
## Design Health Score — Hero section only (`src/app/page.tsx` lines 33-70)

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 8 | Aesthetic and Minimalist Design | 4 | Hero body down to headline/subtext/CTA, no eyebrow bloat, no leftover logo redundancy |
| 4 | Consistency and Standards | 4 | Nav wordmark and H1 occupy different type scales/zones, don't read as repeating the brand name |
| **Total (2 scored, hero-scoped, not a full 10-heuristic pass)** | | **8/8** | **Excellent for this narrow scope** |

## Direct Answer

Yes — the hero's element count and hierarchy are now clean, confirmed by two independent, isolated assessments plus a live-DOM measurement.

## Element Inventory (verified via `document.querySelectorAll` in a live browser)

Sticky header (persistent chrome, not hero body): logo icon, "Orviana" text wordmark (hidden below 640px), "Collection" nav link.

Hero body: H1 ("Wear Your Spark. Own Your Style."), subhead, CTA button, one product photo. Exactly 1 `<img>` in the hero DOM, confirmed live — the previously-duplicated logo image is gone.

## Design Specificity / Hierarchy Verdict

H1 dominates by scale (5xl-7xl vs 18px nav text), subtext is clearly secondary (~9.9:1 contrast, `text-zinc-400`), CTA is the only saturated-color element in the column. Nav wordmark and hero H1 don't read as duplicate brand statements — different type scales, different zones, different jobs (site identity vs. hero message), unlike the old pattern (raster logo+tagline sitting directly above an H1 repeating that tagline), which was true redundancy.

## Deterministic Scan

Static + live-DOM detector both returned the same single finding inside the hero: `gray-on-color` on the CTA (`text-zinc-950` on `bg-amber-400`). Verified as a false positive in the prior full-page critique (actual contrast ~11.9:1, near-black text on bright gold) — the detector pattern-matches on the "zinc" naming, not computed luminance.

## Issues Found and Resolved

- **[P2 — fixed] First-viewport completeness failed on short mobile viewports.** The mobile hero image was pinned to `h-[55vh]`, which combined with header + headline + subtext + CTA exceeded the viewport height on phones ~667-700px tall (iPhone SE class), pushing the CTA below the fold. Fixed: image height reduced to `h-[34vh]` (mobile) / `h-[45vh]` (sm), body padding `py-16` reduced to `py-10` on mobile. Reverified via `getBoundingClientRect()` at 375x667: CTA now ends at y=634 within a 667px viewport, and confirmed visually via a true viewport-only screenshot (not full-page).
- **[P3 — noted, not changed] Photo is moody/dark against the near-black hero background at a glance.** Deliberate art-directed choice (jeweler's-case aesthetic, vignette overlay); confirmed still legible in the post-fix mobile screenshot, not invisible. Worth a gut-check on a real device but not treated as a defect.
- **[P3 — noted, not changed] Broad headline copy paired with one specific product photo** is a minor thematic looseness if the hero photo rotates in the future, not a current bug.

## What's Working

- Hero body element count is minimal and disciplined: headline, subtext, CTA, one supporting photo — no eyebrow, no duplicate brand mark.
- Hierarchy is unambiguous: size, color, and position all agree on H1 > subtext > CTA > photo.
- New hero photo (pave-halo cat's-eye studs) delivers on all three stated goals: sharp, fully framed with margin, clean gold-on-black background, no competing props.

## Questions to Consider

- Now that the mobile image height is trimmed, is `34vh` still enough presence for the photo to do its "quality proof" job on small phones, or does it read as an afterthought at that size?
- If a future redesign rotates in different hero photos, should the headline/subhead stay generic (as now) so any single-piece photo still fits, or should copy and photo be paired more tightly per campaign?
