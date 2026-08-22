# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Women shopping for fashion jewelry, split roughly evenly between two situations: self-purchase of everyday and statement pieces for their own wardrobe, and gifting for milestones (birthdays, anniversaries, festivals). The storefront must read equally well for someone browsing casually for herself and someone shopping with a specific occasion and recipient in mind.

## Product Purpose

Orviana Jewels sells fashion jewelry that makes luxury-inspired pieces accessible without compromising style, quality, or affordability. The product spans delicate everyday essentials to statement pieces. Success is a shopper finding a piece she trusts enough to buy immediately, whether for herself or as a gift.

## Positioning

Craft and material quality, not just low price. The differentiating claim against other affordable fashion-jewelry sellers is quality of construction (plating, finish, durability) that reads as "luxury-inspired" rather than disposable costume jewelry. Accessibility (price, availability) is real but secondary to this quality claim.

## Operating Context

- Storefront-only phase: browsing and product discovery. Checkout, cart, and payment are a later phase and out of scope for this build.
- Product photography is real: 18 studio shots in `public/products/`, shot on black fabric/velvet, gold-toned pieces, close-up macro style. This is the actual visual evidence of product quality and must be treated as real content, not placeholder.
- Brand mark is real: `public/brand/logo.svg`, a gold ring-and-diamond mark with serif "ORVIANA" wordmark and tagline "Wear Your Spark. Own Your Style." on black.

## Capabilities and Constraints

- Next.js 15 (App Router) + TypeScript + Tailwind v4 already scaffolded in `src/app`, `src/components`, `src/lib`.
- No backend, CMS, or product database exists yet. No product names, prices, materials, SKUs, or descriptions exist anywhere beyond the photos themselves — this is a known, explicit gap, not an oversight. Any catalog data used in this phase is presentational placeholder and must not be dressed up as real inventory (real prices, fabricated stock counts, invented product names presented as final).
- Checkout, cart, payments, and accounts are explicitly out of scope for this phase.

## Brand Commitments

- Name: Orviana Jewels ("Orviana" as the primary mark).
- Tagline: "Wear Your Spark. Own Your Style."
- Mark: gold ring-and-diamond icon + serif wordmark, established in `public/brand/logo.svg`.
- Voice: warm, confident, personal ("your trust, love, and support are the heart of our story") rather than clinical or purely transactional luxury-speak.

## Evidence on Hand

- `docs/mission.md` — full brand mission statement (voice and positioning source).
- `public/brand/logo.svg` — real logo asset.
- `public/products/*.jpeg` — 18 real studio product photographs (gold-toned jewelry, black velvet backdrop, macro/close-up framing). No accompanying names, prices, or descriptions exist for these yet.
- No testimonials, press, case studies, or pricing data exist. Do not fabricate any of these.

## Product Principles

1. Photography carries the quality claim — the craft-and-material positioning must be proven visually through the real product shots, not asserted in copy alone.
2. Serve both shopping modes — self-purchase browsing and occasion-driven gifting — without forcing either into the other's flow.
3. Never fabricate catalog truth — no invented prices, stock levels, SKUs, or reviews presented as real; placeholder data must be visibly placeholder or structurally deferred.
4. Warm, personal voice over generic luxury-speak, consistent with the mission statement's tone.
5. Checkout is a later phase — this build is discovery and browsing only; don't build cart/payment affordances that have nowhere real to go.
