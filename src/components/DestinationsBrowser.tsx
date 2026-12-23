"use client";

import React, { useMemo, useState } from "react";
import { DestinationCard } from "./DestinationCard";
import type { Destination, RegionType } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DestinationsBrowser({ destinations }: { destinations: Destination[] }) {
  const [region, setRegion] = useState<"ALL" | RegionType>("ALL");

  const filtered = useMemo(() => {
    if (region === "ALL") return destinations;
    return destinations.filter((d) => d.region === region);
  }, [destinations, region]);

  return (
    <div>
      <div className="mb-8 inline-flex rounded-full border border-[#E2D9C9] bg-[#F2ECE2] p-1">
        {(
          [
            { key: "ALL", label: "All Desert Regions" },
            { key: "UAE", label: "Arabian Desert (UAE)" },
            { key: "INDIA", label: "Thar Desert (India)" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setRegion(tab.key)}
            className={cn(
              "cursor-pointer rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] transition-all",
              region === tab.key
                ? "bg-[#141210] text-[#FAF7F2]"
                : "text-[#5C544B] hover:text-[#141210]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((dest) => (
          <DestinationCard key={dest.slug} destination={dest} />
        ))}
      </div>
    </div>
  );
}
