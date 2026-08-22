---
target: products page (src/app/products/page.tsx)
total_score: 13
max_score: 32
na_heuristics: 9,10
p0_count: 2
p1_count: 2
timestamp: 2026-08-09T18-11-11Z
slug: src-app-products-page-tsx
---
## Design Health Score — Products (`src/app/products/page.tsx`)

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 1 | No loading indicator beyond flat grey boxes; hover-scale on images implies clickability that doesn't exist |
| 2 | Match System / Real World | 3 | INR formatting and jewelry-appropriate copy register are correct; loses a point for zero real-world category conventions (rings/earrings/bangles) |
| 3 | User Control and Freedom | 1 | No filters, no sort, no breadcrumb, no way back to home anywhere in the app shell |
| 4 | Consistency and Standards | 1 | Hovering, scaling product images promise interactivity that isn't wired up — violates the standard "hover = clickable" ecommerce convention |
| 5 | Error Prevention | 3 | Minimal error surface on a browse-only page, but the duplicate "Wild Fern Cuff Trio" listing (ids 14/15) is exactly the kind of catalog error this heuristic should catch |
| 6 | Recognition Rather Than Recall | 1 | No filters or anchors; comparing two studs requires holding position and price in memory while scrolling |
| 7 | Flexibility and Efficiency | 0 | Zero filtering, sorting, or search across 18 mixed-category items |
| 8 | Aesthetic and Minimalist Design | 3 | Genuinely clean and uncluttered, though it borders on under-designed given the #7 gap |
| 9 | Error Recovery | n/a | No error states exist on this page |
| 10 | Help and Documentation | n/a | A simple browse grid has no task complex enough to warrant help text |
| **Total** | | **13/32** | **Poor** (41%) |

## Design Specificity Verdict — Products

**LLM assessment**: Partially specific, not fully authored. The `zinc-950` background and `amber-200` accents correctly carry the homepage's identity over, but everything else is generic-grid default: a plain `<h1>` + one-line `<p>`, an unstyled CSS grid of uniform square cards, no category structure, and the display serif registered in `layout.tsx` for brand voice is never used here — it's all sans, same as any SaaS dashboard. Strip the color tokens and this is the Tailwind docs' product-grid example. Forcing all 18 portrait product photos into `aspect-square` crops has a real, verified cost: the source images are ~570×1013 (ratio 0.56), and the square crop visibly cuts off the necklace chain and one earring on the Cherry Blossom Pendant Set card.

**Deterministic scan**: Static source scan came back clean (exit 0). The live DOM pass under the injected detector found `overused-font` (geist at 100% of text, likely low-signal since a single sans family site-wide is often deliberate) and `image-hover-transform` matching 18 `<img>` elements — every single product card. This is the same root cause the design-review agent identified independently (cards aren't links), found by two isolated passes without coordination.

**False positive flagged**: `overused-font` is a weak signal here — one typeface site-wide is a normal, often intentional choice, not inherently a defect.

## Overall Impression

The page inherits the right color system from the homepage but stops there — it's a flat, unfiltered dump of 18 mixed-category products with no clickable destination behind any of them. The single biggest opportunity: right now nothing on this page is actually a product page. Fixing that one gap (wiring `product.slug` to a real link) resolves the visibility, consistency, and recognition failures simultaneously.

## What's Working

1. **Color system inherited correctly.** Dark ground and warm `amber-200` accents carry over from the homepage with good contrast, not rebuilt from scratch.
2. **`next/image` used properly** with responsive `sizes` — genuine engineering care on image delivery, even though the crop choice undermines it.
3. **Grid mechanics hold up.** CSS Grid keeps rows aligned correctly under uneven description lengths, verified on screen.

## Priority Issues

- **[P0] Product cards are not links anywhere.** `product.slug` is defined in the `Product` type and never referenced in the page. There is no detail route, no `<a>`/`<Link>`, no `onClick` — combined with the hover-scale treatment, the page promises clickability it doesn't deliver, dead-ending the visitor's core job of evaluating a product. *Fix*: wrap each card in `next/link` to `/products/${product.slug}` (even a stub detail page), or remove the hover-scale affordance until it goes somewhere. *Suggested command*: `/impeccable layout`
- **[P0] No path back to the homepage.** `layout.tsx` renders no header, nav, or logo anywhere in the app shell — a visitor who followed "Shop the Collection" here has no on-page way back. *Fix*: add a persistent header with a logo-as-home-link in `layout.tsx`. *Suggested command*: `/impeccable layout`
- **[P1] Duplicate listing: "Wild Fern Cuff Trio" (ids 14 & 15).** Same name, same price, distinguishable only by reading the description — reads as two purchasable SKUs at a glance. This is an information-architecture gap (`Product` has one `imageFilename`, no multi-image concept), not a placeholder-data complaint. *Fix*: merge into one product with an image array, or give genuinely distinct variants distinct names. *Suggested command*: `/impeccable layout`
- **[P1] Zero filtering or categorization across 18 mixed-category items.** Studs, bangles/cuffs/kadas, and one pendant set are interleaved with no grouping, tabs, or filters — the single biggest gap between "browsing surface" and what's shipped. *Fix*: minimum viable fix is category section headers (studs / bangles & cuffs / sets); that alone fixes grouping, chunking, and recognition-over-recall together. *Suggested command*: `/impeccable layout`
- **[P2] Aspect-square crop discards ~44% of every photo's vertical frame.** Verified against source dimensions; visibly cuts the necklace chain on the Cherry Blossom Pendant Set card. PRODUCT.md states photography *is* the quality claim — cropping away structural detail undercuts that mechanically. *Fix*: use `aspect-[4/5]` or the images' native ratio instead of forcing square. *Suggested command*: `/impeccable layout`

## Persona Red Flags

**Gifting shopper** (has an occasion and recipient in mind): no way to jump past the 10 stud-earring listings leading the grid to reach bangles; nothing signposts the category shift.

**Self-browsing shopper**: no sort-by-price or style grouping; the 10 studs are subtly differentiated (triangle vs. oval vs. round cat's-eye) in ways visible only by reading each description carefully, forcing linear side-by-side comparison with no assistance.

Neither persona can complete PRODUCT.md's stated success metric ("a shopper finding a piece she trusts enough to buy") because there is no product detail view to build that trust on — the P0 above blocks this identically for both.

## Minor Observations

- No `<main>` landmark; the page is a bare `<div>` inside `<body>`.
- Cards have no visible focus ring for keyboard users, consistent with there being nothing focusable to land on.
- Loading state is a flat, unstyled `bg-zinc-900` block with no shimmer — on a real connection, 18 grey boxes sit for a beat before content pops in.
- Grid gap (`gap-x-6 gap-y-10`) is generous and reads clean at desktop.

## Questions to Consider

- What would this page look like with even the simplest category grouping, before adding full filter UI?
- Does every product need its own detail page right now, or would a lightweight modal/quick-view close the "dead click" gap faster?
- Is the aspect-square crop a deliberate grid-uniformity choice worth keeping despite the cost to the photography, or should the grid adapt to the photos instead?
