import { DestinationsBrowser } from "@/components/DestinationsBrowser";
import { listDestinations } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Desert Regions",
  description:
    "Explore our Arabian Desert (UAE) and Thar Desert (India) regions exclusively curated for desert tour packages.",
};

export default function DestinationsPage() {
  const destinations = listDestinations();

  return (
    <div className="bg-[#FAF7F2] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F703B]">
            Desert Regions • Exclusive Focus
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-medium text-[#141210] leading-[1.06]">
            Four distinct desert landscapes.
          </h1>
          <p className="mt-4 text-base text-[#5C544B] leading-relaxed">
            Select any desert region below to browse matching safaris, tent camps, morning or
            evening dune tours, private experiences, and family packages with live INR / AED
            currency conversion.
          </p>
        </header>

        <DestinationsBrowser destinations={destinations} />
      </div>
    </div>
  );
}
