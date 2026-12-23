import Link from "next/link";
import { ArrowRight, Compass, Globe2, ShieldCheck } from "lucide-react";
import { PLACEHOLDER_CONTACT } from "@/lib/utils";

export const metadata = {
  title: "About Us",
  description:
    "About SAMPLE DESERT — exclusive desert tour showcase built with placeholder business identity ready for replacement before launch.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF7F2]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex rounded-full bg-[#F2ECE2] border border-[#E2D9C9] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8F703B]">
              Placeholder Brand Story • Replace Before Launch
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#141210] leading-[1.06]">
              Dedicated Exclusively to Desert Journeys.
            </h1>
            <p className="text-base leading-relaxed text-[#5C544B]">
              <strong>{PLACEHOLDER_CONTACT.brandName}</strong> is a focused desert tour
              platform template covering safaris, canvas camps, evening and morning dune
              tours, private desert dinners, premium expeditions, and family packages.
            </p>
            <p className="text-sm leading-relaxed text-[#5C544B]">
              No legal registration details, certifications, historical awards, or physical
              addresses have been fabricated. Replace{" "}
              <span className="font-medium text-[#141210]">
                {PLACEHOLDER_CONTACT.legalEntity}
              </span>
              , supplier itineraries, and verified pricing prior to going live.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full bg-[#141210] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#8F703B] transition-colors"
              >
                <span>Browse Desert Packages</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#141210] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#141210] hover:bg-[#F2ECE2] transition-colors"
              >
                <span>Contact Desk</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-[#E2D9C9]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/sunset-ridge.jpg"
                alt="Golden-hour silhouettes standing atop a sweeping copper desert sand dune ridge"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-[#E2D9C9] mt-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/thar-sunset.jpg"
                alt="Sam Sand Dunes in the Thar Desert glowing during late-afternoon sunset"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Compass,
              title: "Curated Desert Pacing",
              desc: "Itineraries timed around cooler morning and golden-hour light, with clear guidance for families, elders, and adventure travellers.",
            },
            {
              icon: Globe2,
              title: "Dual-Currency Clarity",
              desc: "Native INR (₹) and AED (د.إ) support storing original base currencies and displaying explicit estimate disclosures.",
            },
            {
              icon: ShieldCheck,
              title: "Privacy & Trust First",
              desc: "Zero fabricated reviews, no dark-pattern urgency timers, unchecked DPDP consent boxes, and sandbox payment verification.",
            },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="rounded-2xl border border-[#E2D9C9] bg-white p-7">
                <Icon className="h-6 w-6 text-[#8F703B] mb-4" />
                <h2 className="font-display text-2xl font-medium text-[#141210]">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5C544B]">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
