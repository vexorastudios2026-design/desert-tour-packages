"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryItem } from "@/lib/seed-data";

export function DesertGallery({ items }: { items: GalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + items.length) % items.length));
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, showPrev, showNext]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      {/* Editorial Asymmetric Monograph Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {items.map((item, idx) => {
          const spanClass =
            idx === 0
              ? "md:col-span-7 aspect-[16/10]"
              : idx === 1
              ? "md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[340px]"
              : idx === 2
              ? "md:col-span-4 aspect-[4/3]"
              : idx === 3
              ? "md:col-span-4 aspect-[4/3]"
              : idx === 4
              ? "md:col-span-4 aspect-[4/3]"
              : idx === 5
              ? "md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[340px]"
              : idx === 6
              ? "md:col-span-7 aspect-[16/10]"
              : "md:col-span-12 aspect-[16/9] md:aspect-[21/7]";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group cursor-pointer relative overflow-hidden rounded-xl border border-[#E2D9C9] bg-[#1D1A16] text-left focus:outline-none focus:ring-1 focus:ring-[#B9975B] ${spanClass}`}
              aria-label={`Open photograph: ${item.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/78 via-[#141210]/12 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#141210]/50 text-[#FAF7F2] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                <div>
                  <span className="block text-[9px] font-medium uppercase tracking-[0.2em] text-[#D4B77A]">
                    {String(idx + 1).padStart(2, "0")} · {item.location}
                  </span>
                  <span className="mt-1 block font-display text-xl sm:text-2xl font-medium text-[#FAF7F2] leading-tight">
                    {item.title}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Matte Charcoal Lightbox Modal */}
      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141210]/95 p-4 sm:p-8 backdrop-blur-xs"
          onClick={close}
        >
          <div
            className="animate-modal-in relative w-full max-w-5xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[#FAF7F2]">
              <div>
                <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D4B77A]">
                  {current.location} · {activeIndex !== null ? activeIndex + 1 : 0} / {items.length}
                </div>
                <h3 className="mt-0.5 font-display text-2xl sm:text-3xl font-medium">
                  {current.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close gallery viewer"
                className="cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF7F2] hover:border-[#D4B77A] hover:text-[#D4B77A] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0D0B09]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[72vh] w-full object-contain bg-[#0D0B09]"
              />
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#141210]/70 text-[#FAF7F2] hover:border-[#D4B77A] hover:text-[#D4B77A] transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#141210]/70 text-[#FAF7F2] hover:border-[#D4B77A] hover:text-[#D4B77A] transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C6BBAA]">
              <span>{current.alt}</span>
              <span className="tracking-[0.04em]">Photo credit: {current.credit}</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
