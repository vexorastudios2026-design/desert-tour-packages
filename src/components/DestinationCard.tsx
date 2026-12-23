import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PriceDisplay } from "./PriceDisplay";
import type { Destination } from "@/lib/types";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      href={`/packages?destination=${destination.slug}`}
      className="group relative flex aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E2D9C9] bg-[#141210]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={destination.hero_image}
        alt={`${destination.name}, ${destination.country}`}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/28 to-transparent transition-opacity duration-500" />
      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
        <span className="rounded-full bg-[#FAF7F2]/90 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#141210]">
          {destination.region === "INDIA" ? "India" : destination.country}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#FAF7F2] leading-none">
            {destination.name}
          </h3>
          <p className="mt-1.5 text-xs text-[#E4DDD0] line-clamp-1 max-w-[230px]">
            {destination.tagline}
          </p>
          {destination.starting_price_base && destination.starting_currency ? (
            <div className="mt-2.5 text-[11px] text-[#D4B77A] flex items-center gap-1">
              <span>From</span>
              <PriceDisplay
                amount={destination.starting_price_base}
                baseCurrency={destination.starting_currency}
                className="font-semibold text-[#FAF7F2]"
              />
            </div>
          ) : null}
        </div>
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FAF7F2]/40 bg-[#FAF7F2]/10 text-[#FAF7F2] backdrop-blur-xs transition-all duration-300 group-hover:bg-[#8F703B] group-hover:border-[#8F703B]">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
