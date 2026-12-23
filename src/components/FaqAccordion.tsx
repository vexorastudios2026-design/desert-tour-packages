"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/seed-data";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);

  return (
    <div className="divide-y divide-[#E2D9C9] border-y border-[#E2D9C9]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="transition-colors">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              className="cursor-pointer flex w-full items-center justify-between gap-6 py-6 text-left group"
            >
              <span className="text-base sm:text-lg font-medium text-[#141210] leading-snug group-hover:text-[#8F703B] transition-colors">
                {item.question}
              </span>
              <span
                className={cn(
                  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D2C5B0] text-[#8F703B] transition-all duration-300",
                  isOpen && "rotate-180 bg-[#141210] border-[#141210] text-[#D4B77A]"
                )}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            {isOpen ? (
              <div
                id={`faq-panel-${item.id}`}
                role="region"
                className="pb-6 pr-12 text-sm leading-relaxed text-[#5C544B] max-w-2xl"
              >
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
