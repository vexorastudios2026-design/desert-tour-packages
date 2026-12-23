import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { PriceDisplay } from "./PriceDisplay";
import type { TravelPackage } from "@/lib/types";

export function PackageCard({ pkg }: { pkg: TravelPackage }) {
  const coverImage = pkg.gallery[0] || "/images/pkg-red-dunes-safari.jpg";

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E2D9C9] bg-[#FFFFFF] transition-all duration-500 ease-out hover:border-[#B9975B]/75">
      <Link
        href={`/packages/${pkg.slug}`}
        className="relative aspect-[16/11] w-full overflow-hidden bg-[#E5DCCD]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverImage}
          alt={`${pkg.title} — ${pkg.destination_name}`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/70 via-transparent to-transparent" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#141210]/72 backdrop-blur-xs border border-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#FAF7F2]">
            {pkg.region === "INDIA" ? "Thar Desert" : "Arabian Desert"}
          </span>
          <span className="inline-flex items-center rounded-full bg-[#FAF7F2]/92 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#5C544B] shrink-0">
            INR / AED · Sample
          </span>
        </div>

        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] text-[#F2ECE2]">
          <span className="inline-flex items-center gap-1.5 tracking-[0.06em] truncate">
            <MapPin className="h-3.5 w-3.5 text-[#D4B77A] shrink-0" />
            <span className="truncate">{pkg.destination_name}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#141210]/55 backdrop-blur-xs px-2.5 py-0.5 text-[10px] tracking-[0.08em] uppercase shrink-0">
            <Clock className="h-3 w-3 text-[#D4B77A]" />
            {pkg.duration_label.split(" (")[0]}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap gap-x-2.5 gap-y-1 mb-2.5">
          {pkg.category_tags.slice(0, 1).map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F703B]"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link href={`/packages/${pkg.slug}`} className="group/title">
          <h3 className="font-display text-xl sm:text-[22px] font-semibold leading-snug text-[#141210] group-hover/title:text-[#8F703B] transition-colors">
            {pkg.title}
          </h3>
        </Link>

        <p className="mt-2.5 text-[13px] leading-relaxed text-[#5C544B] line-clamp-2 flex-1">
          {pkg.short_description}
        </p>

        <div className="mt-6 pt-5 border-t border-[#ECE4D7] space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <span className="block text-[9px] font-medium uppercase tracking-[0.18em] text-[#7A7064]">
                Starting per adult (sample)
              </span>
              <PriceDisplay
                amount={pkg.adult_price_base}
                baseCurrency={pkg.base_currency}
                className="text-xl font-medium text-[#141210] mt-0.5"
                showBaseNote
              />
            </div>
            <span className="text-[10px] uppercase tracking-[0.14em] text-[#7A7064]">
              {pkg.base_currency} base
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href={`/packages/${pkg.slug}`}
              className="inline-flex items-center justify-center rounded-full border border-[#D2C5B0] px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#141210] transition-colors hover:border-[#141210] hover:bg-[#F2ECE2]"
            >
              View Details
            </Link>
            <Link
              href={`/checkout?package=${pkg.slug}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141210] px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:bg-[#8F703B]"
            >
              <span>Book Now</span>
              <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
