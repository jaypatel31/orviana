"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type HeroSlide = {
  src: string;
  alt: string;
  objectPosition?: string;
};

const INTERVAL_MS = 4000;

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <>
      {slides.map((slide, i) => (
        <Image
          key={slide.src}
          src={`/products/${encodeURIComponent(slide.src)}`}
          alt={slide.alt}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          style={{ objectPosition: slide.objectPosition ?? "50% 50%" }}
          className={`object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
          priority={i === 0}
        />
      ))}
      {slides.length > 1 && (
        <div className="absolute right-0 bottom-4 left-0 z-10 flex justify-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show ${slide.alt}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-5 bg-amber-300" : "w-1.5 bg-zinc-50/40"
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}
