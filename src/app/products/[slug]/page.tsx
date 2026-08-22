import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  products,
  categoryLabels,
  getProductBySlug,
  formatINR,
} from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const imageUrl = `/products/${encodeURIComponent(product.images[0])}`;
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | Orviana Jewels`,
      description: product.description,
      url: `/products/${product.slug}`,
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Orviana Jewels`,
      description: product.description,
      images: [imageUrl],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: categoryLabels[product.category],
    image: product.images.map(
      (image) => `${SITE_URL}/products/${encodeURIComponent(image)}`,
    ),
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.priceINR,
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/products/${product.slug}`,
    },
  };

  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    <div className="min-h-[calc(100dvh-4rem)] bg-zinc-950 px-6 py-16 text-zinc-50 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/products"
          className="inline-block rounded-sm py-2 text-sm text-zinc-400 transition-colors hover:text-zinc-50 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
        >
          <span aria-hidden="true">&larr;</span> Back to the Collection
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="order-2 grid grid-cols-1 gap-4 lg:order-1">
            {product.images.map((image, index) => (
              <div
                key={image}
                className="relative aspect-[4/5] overflow-hidden rounded-lg bg-zinc-900"
              >
                <Image
                  src={`/products/${encodeURIComponent(image)}`}
                  alt={
                    product.images.length > 1
                      ? `${product.name}, view ${index + 1}`
                      : product.name
                  }
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-xs font-medium tracking-[0.2em] text-amber-200/80 uppercase">
              {categoryLabels[product.category]}
            </p>
            <h1 className="font-display mt-4 text-4xl leading-tight text-zinc-50">
              {product.name}
            </h1>
            <p className="mt-4 text-lg font-medium text-amber-200">
              {formatINR(product.priceINR)}
            </p>
            <p className="mt-6 max-w-md text-base text-zinc-400">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
