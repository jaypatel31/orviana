import Image from "next/image";
import Link from "next/link";
import InstagramIcon from "./InstagramIcon";
import { INSTAGRAM_URL } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-10">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-sm focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
        >
          <Image
            src="/brand/logo-icon.webp"
            alt="Orviana Jewels"
            width={550}
            height={550}
            className="h-10 w-10"
            priority
          />
          <span className="font-display text-lg text-zinc-50">Orviana</span>
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-6">
          <Link
            href="/products"
            className="inline-block rounded-sm py-2 text-sm text-zinc-300 transition-colors hover:text-zinc-50 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
          >
            Collection
          </Link>
          <Link
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Orviana Jewels on Instagram"
            className="inline-flex rounded-sm p-2 text-zinc-300 transition-colors hover:text-amber-300 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
          >
            <InstagramIcon />
          </Link>
        </nav>
      </div>
    </header>
  );
}
