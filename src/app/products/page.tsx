import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  products,
  categoryLabels,
  formatINR,
  type Category,
} from "@/lib/products";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Shop the full Orviana Jewels collection: cat's-eye earrings, tulip bracelets, anti-tarnish bangles & kada, and matching sets.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "The Collection | Orviana Jewels",
    description:
      "Shop the full Orviana Jewels collection: cat's-eye earrings, tulip bracelets, anti-tarnish bangles & kada, and matching sets.",
    url: "/products",
  },
};

const categoryOrder: Category[] = [
  "earrings",
  "bracelets",
  "bangles",
  "sets",
];
const PRIORITY_COUNT = 3;

export default function ProductsPage() {
  let renderedCount = 0;

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-zinc-950 px-6 py-16 text-zinc-50 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold tracking-tight text-amber-200 sm:text-4xl">
          The Collection
        </h1>

        {categoryOrder.map((category) => {
          const items = products.filter(
            (product) => product.category === category,
          );
          if (items.length === 0) return null;
          return (
            <section key={category} className="mt-16 first:mt-12">
              <h2 className="mb-6 text-xs font-medium tracking-[0.2em] text-amber-200/80 uppercase">
                {categoryLabels[category]}
              </h2>
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => {
                  const isPriority = renderedCount < PRIORITY_COUNT;
                  renderedCount += 1;
                  return (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      className="group rounded-sm focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 focus-visible:outline-none"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-zinc-900">
                        <Image
                          src={`/products/${encodeURIComponent(product.images[0])}`}
                          alt={product.name}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                          priority={isPriority}
                        />
                      </div>
                      <div className="mt-4 flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-base font-medium text-zinc-50">
                            {product.name}
                          </h3>
                          <p className="mt-1 text-sm text-zinc-400">
                            {product.description}
                          </p>
                        </div>
                        <span className="shrink-0 text-sm font-medium text-amber-200">
                          {formatINR(product.priceINR)}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
