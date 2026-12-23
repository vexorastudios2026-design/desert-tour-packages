import { getExchangeRateLabel } from "@/lib/currency";

export function DemoBanner() {
  return (
    <div className="no-print bg-[#141210] text-[#E6DDD0] border-b border-[#29241E] text-[10px] sm:text-[11px] tracking-[0.06em]">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex shrink-0 whitespace-nowrap items-center border border-[#B9975B]/60 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#D4B77A]">
            Demo Preview
          </span>
          <span className="hidden md:inline truncate text-[#CFC5B5]">
            Placeholder desert packages, sample pricing &amp; sandbox checkout — replace details before live launch.
          </span>
          <span className="md:hidden truncate text-[#CFC5B5]">
            Desert preview — sample data &amp; sandbox checkout.
          </span>
        </div>
        <div className="text-[10px] sm:text-[11px] text-[#B9AB96] tabular-nums whitespace-nowrap shrink-0">
          Sample FX: {getExchangeRateLabel()}
        </div>
      </div>
    </div>
  );
}
