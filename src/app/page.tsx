import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { INSTAGRAM_URL } from "@/lib/site";
import Reveal from "@/components/Reveal";
import HeroSlider, { type HeroSlide } from "@/components/HeroSlider";
import InstagramIcon from "@/components/InstagramIcon";

const heroSlides: HeroSlide[] = [
  {
    src: "WhatsApp Image 2026-08-08 at 05.05.19 (2).jpeg",
    alt: "Pave halo cat's-eye stud earrings",
    objectPosition: "50% 30%",
  },
  {
    src: "Tulip_bracelet.jpeg",
    alt: "Crimson Vine Tulip Bracelet",
    objectPosition: "50% 50%",
  },
  {
    src: "WhatsApp Image 2026-08-08 at 05.05.31 (2).jpeg",
    alt: "Floret Cluster Kada",
    objectPosition: "38% 55%",
  },
  {
    src: "WhatsApp Image 2026-08-08 at 05.05.36.jpeg",
    alt: "Cherry Blossom Pendant Set",
    objectPosition: "50% 75%",
  },
];

// One representative shot per category we actually have. "Ring" has no
// product in the catalog, so it's omitted rather than faked.
// Boxes are landscape-ish while the source photos are portrait, so each
// crops with object-cover; objectPosition is tuned per photo so the piece
// itself stays in frame even though empty background gets cut.
const galleryItems = [
  {
    slug: "crimson-vine-tulip-bracelet",
    label: "Bracelets",
    span: "lg:col-span-7 lg:row-span-3",
    objectPosition: "50% 50%",
  },
  {
    slug: "braided-halo-cats-eye-studs",
    label: "Earrings",
    span: "lg:col-span-5 lg:row-span-1",
    objectPosition: "50% 42%",
  },
  {
    slug: "floret-cluster-kada",
    label: "Bangles & Kada",
    span: "lg:col-span-5 lg:row-span-1",
    objectPosition: "38% 55%",
  },
  {
    slug: "cherry-blossom-pendant-set",
    label: "Necklaces",
    span: "lg:col-span-5 lg:row-span-1",
    objectPosition: "50% 75%",
  },
] as const;

const galleryPieces = galleryItems
  .map((item) => {
    const product = products.find((p) => p.slug === item.slug);
    return product ? { ...item, product } : null;
  })
  .filter((item): item is NonNullable<typeof item> => Boolean(item));

const ctaFocusRing =
  "focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 focus-visible:outline-none";

const ctaClasses = `inline-flex w-fit items-center justify-center rounded-full bg-amber-400 px-8 py-3.5 text-sm font-medium text-zinc-950 shadow-md shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/20 motion-safe:active:scale-[0.98] motion-safe:active:translate-y-0 ${ctaFocusRing}`;

export default function Home() {
  return (
    <div className="bg-zinc-950 text-zinc-50">
      {/* Hero */}
      <section className="grid grid-cols-1 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-12 lg:items-center">
        <div className="order-2 flex flex-col justify-center px-6 pt-6 pb-10 sm:px-10 sm:py-16 lg:order-1 lg:col-span-5 lg:px-16">
          <h1 className="font-display text-5xl leading-[0.98] font-semibold text-zinc-50 motion-safe:[animation:fade-in-up_0.7s_ease-out_both] sm:text-6xl lg:text-7xl">
            Wear Your Spark.
            <br />
            Own Your Style.
          </h1>
          <p className="mt-6 max-w-md text-base text-zinc-400 motion-safe:[animation:fade-in-up_0.7s_ease-out_0.1s_both] sm:text-lg">
            For everyday elegance, or the milestone you&apos;re about to
            celebrate.
          </p>
          <Link
            href="/products"
            className={`mt-10 motion-safe:[animation:fade-in-up_0.7s_ease-out_0.2s_both] ${ctaClasses}`}
          >
            Shop the Collection
          </Link>
        </div>

        {/* Case-framed hero photo, sized to match the text column's own content height, not the full row */}
        <div className="relative order-1 h-[34vh] p-6 sm:h-[45vh] sm:p-8 lg:order-2 lg:col-span-7 lg:aspect-video lg:h-auto lg:p-10">
          <div className="relative h-full w-full overflow-hidden rounded-2xl ring-1 ring-amber-300/20">
            <HeroSlider slides={heroSlides} />
            {/* box-interior vignette, cropped tight to minimize the backdrop */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.7)_100%)]" />
          </div>
        </div>
      </section>

      {/* Craft / mission */}
      <Reveal className="px-6 py-16 sm:px-10 sm:py-28 lg:py-40">
        <section className="mx-auto max-w-3xl text-center">
          <h2 className="text-xs font-medium tracking-[0.2em] text-amber-200/80 uppercase">
            Our Story
          </h2>
          <blockquote className="font-display mt-6 text-3xl leading-snug text-zinc-50 sm:text-4xl">
            &ldquo;The perfect piece of jewellery doesn&apos;t just complete an
            outfit. It tells a story, celebrates milestones, and becomes part of
            cherished memories.&rdquo;
          </blockquote>
          <p className="mx-auto mt-8 max-w-xl text-base text-zinc-400">
            Thoughtfully curated for quality and craft, so every piece feels
            luxurious, wearable, and entirely yours.
          </p>
        </section>
      </Reveal>

      {/* Photography: asymmetric editorial grid, one shot per category */}
      <Reveal className="px-6 pb-28 sm:px-10 sm:pb-32 lg:px-16 lg:pb-40">
        <section className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-xs font-medium tracking-[0.2em] text-amber-200/80 uppercase">
            Collection
          </h2>
          <div className="grid grid-cols-1 gap-5 lg:[grid-auto-rows:16rem] lg:grid-cols-12">
            {galleryPieces.map(
              ({ product, label, span, objectPosition }, index) => (
                <Reveal
                  key={product.id}
                  delayMs={index * 90}
                  className={`${span} lg:h-full`}
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className={`group flex h-full flex-col ${ctaFocusRing} rounded-lg`}
                  >
                    <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-lg bg-zinc-900 shadow-lg ring-1 shadow-black/40 ring-amber-300/10 lg:aspect-auto">
                      <Image
                        src={`/products/${encodeURIComponent(product.images[0])}`}
                        alt={product.name}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        style={{ objectPosition }}
                        className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-3 block text-xs font-medium tracking-[0.15em] text-amber-200/80 uppercase">
                      {label}
                    </span>
                  </Link>
                </Reveal>
              ),
            )}
          </div>
        </section>
      </Reveal>

      {/* Closing CTA */}
      <Reveal className="border-t border-zinc-800 px-6 py-24 text-center sm:px-10">
        <section>
          <p className="mx-auto max-w-lg text-base text-zinc-400">
            Every piece is chosen for quality, versatility, and elegance, so it
            never feels disposable.
          </p>
          <Link href="/products" className={`mt-8 ${ctaClasses}`}>
            Shop the Collection
          </Link>
        </section>
      </Reveal>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-6 py-10 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <Image
              src="/brand/logo-icon.webp"
              alt="Orviana Jewels"
              width={550}
              height={550}
              className="h-9 w-9"
            />
            <span className="font-display text-lg text-zinc-50">
              Orviana Jewels
            </span>
          </div>
          <nav className="flex items-center gap-8 text-sm text-zinc-400">
            <Link
              href="/"
              className="inline-block py-2 transition-colors hover:text-zinc-50"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="inline-block py-2 transition-colors hover:text-zinc-50"
            >
              Collection
            </Link>
            <Link
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Orviana Jewels on Instagram"
              className="inline-flex p-2 transition-colors hover:text-amber-300"
            >
              <InstagramIcon />
            </Link>
          </nav>
          <p className="text-xs text-zinc-400">
            &copy; {new Date().getFullYear()} Orviana Jewels. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
