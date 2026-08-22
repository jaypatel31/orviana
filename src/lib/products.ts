export type Category = "earrings" | "bracelets" | "bangles" | "sets";

export const categoryLabels: Record<Category, string> = {
  earrings: "Earrings",
  bracelets: "Bracelets",
  bangles: "Bangles & Cuffs",
  sets: "Sets",
};

export type Product = {
  id: string;
  slug: string;
  images: string[];
  category: Category;
  name: string;
  description: string;
  priceINR: number;
};

export const products: Product[] = [
  {
    id: "1",
    slug: "sunstone-trinity-studs",
    images: ["WhatsApp Image 2026-08-08 at 05.05.19.jpeg"],
    category: "earrings",
    name: "Sunstone Trinity Studs",
    description:
      "A rounded-square cat's-eye stone in a warm honey-gold shade, set flush inside a smooth, softly organic gold-tone bezel with no faceting or extra stones. The gentle asymmetric edge and warm glow make this a quiet, versatile stud that catches light softly rather than sparkling, easy to wear from morning to night.",
    priceINR: 299,
  },
  {
    id: "2",
    slug: "golden-trine-studs",
    images: ["WhatsApp Image 2026-08-08 at 05.05.19 (1).jpeg"],
    category: "earrings",
    name: "Golden Trine Studs",
    description:
      "A rounded-triangle cat's-eye cabochon in the same warm cream-gold tone, held in a slim two-tone rim that's brighter along the top edge and softer at the base. Smaller and more angular than the Sunstone pair, it sits close to the earlobe for a neat, everyday look that layers well with other studs.",
    priceINR: 299,
  },
  {
    id: "3",
    slug: "pave-halo-cats-eye-studs",
    images: ["WhatsApp Image 2026-08-08 at 05.05.19 (2).jpeg"],
    category: "earrings",
    name: "Pave Halo Cat's-Eye Studs",
    description:
      "An oval cream cat's-eye cabochon framed by a full ring of tiny pave-set crystals, with a matching crystal-studded bail sitting above the stone like a delicate loop. The most detailed and sparkly design in the earring edit, built to catch the light for evenings, celebrations, and festive wear.",
    priceINR: 299,
  },
  {
    id: "4",
    slug: "soft-triangle-cats-eye-studs",
    images: ["WhatsApp Image 2026-08-08 at 05.05.19 (3).jpeg"],
    category: "earrings",
    name: "Soft Triangle Cat's-Eye Studs",
    description:
      "A gently rounded triangular cat's-eye stone set in a plain, high-polish gold bezel. Its softened corners and smaller scale give it a more relaxed silhouette than the Golden Trine studs, making it an easy, comfortable pick for daily wear under a dupatta or scarf.",
    priceINR: 299,
  },
  {
    id: "5",
    slug: "moonlit-clover-studs",
    images: ["WhatsApp Image 2026-08-08 at 05.05.20.jpeg"],
    category: "earrings",
    name: "Moonlit Clover Studs",
    description:
      "An open, four-petal clover silhouette in mixed rose-gold and silver-tone metal, with a swirling wire vine at the centre and four tiny clear crystal accents scattered across the petals. A cream cat's-eye backing disc peeks through the cutouts for extra shine, giving this stud more movement and detail than the plain-bezel styles.",
    priceINR: 299,
  },
  {
    id: "6",
    slug: "classic-oval-cats-eye-studs",
    images: ["WhatsApp Image 2026-08-08 at 05.05.20 (1).jpeg"],
    category: "earrings",
    name: "Classic Oval Cat's-Eye Studs",
    description:
      "A generously sized oval cat's-eye stone set in a plain, polished gold bezel, noticeably bigger and bolder than the Sunstone and Golden Trine styles. A clean, statement-making everyday stud with a warm, creamy glow that reads well from a distance.",
    priceINR: 299,
  },
  {
    id: "7",
    slug: "round-button-cats-eye-studs",
    images: ["WhatsApp Image 2026-08-08 at 05.05.20 (2).jpeg"],
    category: "earrings",
    name: "Round Button Cat's-Eye Studs",
    description:
      "Simple round button studs featuring a warm cream cat's-eye cabochon set in a slim gold rim. Compact, lightweight, and understated, they're an easy grab-and-go pair that pairs with practically any outfit or occasion.",
    priceINR: 299,
  },
  {
    id: "8",
    slug: "braided-halo-cats-eye-studs",
    images: ["WhatsApp Image 2026-08-08 at 05.05.21.jpeg"],
    category: "earrings",
    name: "Braided Halo Cat's-Eye Studs",
    description:
      "A round cream cat's-eye stone framed by a twisted, rope-textured gold border that adds tactile detail around the edge. The braided rim gives this stud more visual weight than the plain-bezel round styles while keeping the same soft, milky glow at the centre.",
    priceINR: 299,
  },
  {
    id: "9",
    slug: "teardrop-cats-eye-studs",
    images: ["WhatsApp Image 2026-08-08 at 05.05.21 (1).jpeg"],
    category: "earrings",
    name: "Teardrop Cat's-Eye Studs",
    description:
      "A teardrop-shaped cat's-eye cabochon set in a smooth gold bezel, with the pointed end sitting upward for a soft, elongating silhouette. Understated and lightweight enough for all-day wear, it adds a slightly softer shape to the collection than the round and oval studs.",
    priceINR: 299,
  },
  {
    id: "10",
    slug: "emerald-cut-cats-eye-studs",
    images: ["WhatsApp Image 2026-08-08 at 05.05.21 (2).jpeg"],
    category: "earrings",
    name: "Emerald-Cut Cat's-Eye Studs",
    description:
      "A rectangular, emerald-cut-style cat's-eye stone set in a clean gold bezel with gently rounded corners. The structured, faceted-look cut gives it a slightly more modern edge than the oval and round studs in the edit, suiting both office wear and evening looks.",
    priceINR: 299,
  },
  {
    id: "19",
    slug: "crimson-vine-tulip-bracelet",
    images: ["Tulip_bracelet.jpeg"],
    category: "bracelets",
    name: "Crimson Vine Tulip Bracelet",
    description:
      "A gold vine-link bracelet set with a run of oval and marquise deep-red crystals arranged like climbing leaves along a slim curved chain. Finished with a lobster clasp and extension chain for an adjustable fit, its rich, jewel-toned colour makes it an easy match for both everyday and festive outfits.",
    priceINR: 299,
  },
  {
    id: "20",
    slug: "garden-bow-tulip-bracelet",
    images: ["Tulip_bracelet2.jpeg"],
    category: "bracelets",
    name: "Garden Bow Tulip Bracelet",
    description:
      "A delicate gold vine bracelet mixing pastel florals: clusters of pink, yellow, and coral crystal blooms alternate with tiny gold vine leaves, while a single purple teardrop stone and a dainty wire bow charm sit at the centre. Finished with a heart-shaped clasp, it's the most colourful and playful piece in the tulip edit.",
    priceINR: 299,
  },
  {
    id: "21",
    slug: "violet-trail-tulip-bracelet",
    images: ["Tulip_bracelet3.jpeg"],
    category: "bracelets",
    name: "Violet Trail Tulip Bracelet",
    description:
      "A gold vine-link bracelet alternating deep purple oval stones with clear marquise crystal leaves along its length, closed with a box clasp. The cooler purple-and-clear palette gives it a softer, jewel-box feel compared to the warmer tones elsewhere in the tulip edit.",
    priceINR: 299,
  },
  {
    id: "22",
    slug: "crystal-vine-tulip-bracelet",
    images: ["Tulip_bracelet4.jpeg"],
    category: "bracelets",
    name: "Crystal Vine Tulip Bracelet",
    description:
      "A gold vine-link bracelet set entirely in clear crystal: oval stones run down the centre framed by marquise crystal leaves on either side, finished with a lobster clasp. The all-clear stones make it the most versatile piece in the tulip edit, pairing easily with any outfit or other jewellery.",
    priceINR: 299,
  },
  {
    id: "11",
    slug: "daisy-trail-bangle-trio",
    images: ["WhatsApp Image 2026-08-08 at 05.05.31.jpeg"],
    category: "bangles",
    name: "Daisy Trail Bangle Trio",
    description:
      "A set of three slim gold bangles, each built from a repeating daisy-flower motif: one in brushed matte gold with tiny crystal joints, one with a bold pave-crystal daisy centrepiece flanked by plain gold flowers, and one finished with a textured gold butterfly among the blooms. Designed to be worn stacked together for a fuller, layered look on the wrist.",
    priceINR: 299,
  },
  {
    id: "12",
    slug: "wing-and-wire-cuff-trio",
    images: ["WhatsApp Image 2026-08-08 at 05.05.31 (1).jpeg"],
    category: "bangles",
    name: "Wing and Wire Cuff Trio",
    description:
      "A trio of open-cuff bangles: one built from a chain of gold rings punctuated by two textured butterfly charms, one a multi-wire cuff set with four bezel crystals along its curved wires, and one a beaded wire cuff finished with a cluster of polished gold balls. Each cuff opens at the back for an easy, adjustable fit.",
    priceINR: 299,
  },
  {
    id: "13",
    slug: "floret-cluster-kada",
    images: ["WhatsApp Image 2026-08-08 at 05.05.31 (2).jpeg"],
    category: "bangles",
    name: "Floret Cluster Kada",
    description:
      "A hinged gold kada with a cluster of pave-set crystal florets and black enamel accents running along one face, closed with a smooth push clasp. The most ornate single bangle in the edit, sized to work as a standalone statement piece for dressier occasions.",
    priceINR: 299,
  },
  {
    id: "14",
    slug: "wild-fern-cuff-trio",
    images: [
      "WhatsApp Image 2026-08-08 at 05.05.32.jpeg",
      "WhatsApp Image 2026-08-08 at 05.05.32 (1).jpeg",
    ],
    category: "bangles",
    name: "Wild Fern Cuff Trio",
    description:
      "A set of three open cuffs cut into fern and leaf silhouettes: a tall feathered fern leaf, a sprig with smaller branching leaves, and a fuller fern vine finished with a textured gold butterfly. Each cuff is tipped with a single clear crystal and opens at the back, so they can be worn alone or stacked together.",
    priceINR: 299,
  },
  {
    id: "16",
    slug: "clover-pave-slim-bangle",
    images: ["WhatsApp Image 2026-08-08 at 05.05.32 (2).jpeg"],
    category: "bangles",
    name: "Clover Pave Slim Bangle",
    description:
      "A slim gold bangle set with a single line of pave crystals running along its outer edge, finished with two clover-shaped pave clusters bracketing the opening. Slim enough to stack with the Daisy Trail or Floret Cluster pieces, or worn on its own for a subtler look.",
    priceINR: 299,
  },
  {
    id: "17",
    slug: "interlocked-oval-pave-kada",
    images: ["WhatsApp Image 2026-08-08 at 05.05.32 (3).jpeg"],
    category: "bangles",
    name: "Interlocked Oval Pave Kada",
    description:
      "A hinged gold kada featuring a panel of interlocking pave-crystal ovals with polished gold ball accents at the joins, closed with a side toggle clasp. The scalloped oval pattern gives it a vintage, art-deco-inspired look that stands out on its own.",
    priceINR: 299,
  },
  {
    id: "18",
    slug: "cherry-blossom-pendant-set",
    images: ["WhatsApp Image 2026-08-08 at 05.05.36.jpeg"],
    category: "sets",
    name: "Cherry Blossom Pendant Set",
    description:
      'A matching necklace and stud earring set styled as cherries: two cream cat\'s-eye cabochons hang from gold leaf caps on a fine gold chain, with matching cherry-shaped studs completing the look. The only full set in the edit, ready to wear as a pair straight out of the box for a coordinated finish.',
    priceINR: 1399,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatINR(amount: number): string {
  return amount.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
}
