import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { DestinationsBrowser } from "@/components/DestinationsBrowser";
import { listDestinations } from "@/lib/db";
import { DESERT_EXPERIENCES } from "@/lib/seed-data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Desert Experiences & Regions",
  description:
    "Explore our seven curated desert tour experiences across Arabian Red Dunes, Al Marmoom Reserve, Liwa Empty Quarter, and the Thar Desert.",
};

export default function ExperiencesPage() {
  const regions = listDestinations();

  return (
    <div className="bg-[#FAF7F2] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 7 Desert Experiences */}
        <section>
          <header className="max-w-3xl mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F703B]">
              Seven Desert Categories
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#141210] leading-[1.08]">
              Desert Experiences
            </h1>
            <p className="mt-4 text-base text-[#5C544B] leading-relaxed">
              Every experience on this platform is dedicated strictly to desert landscapes —
              from sunset dune safaris and starlight canvas camps to gentle family evenings
              and private reserve dining.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DESERT_EXPERIENCES.map((exp, idx) => (
              <Link
                key={exp.slug}
                href={`/packages?category=${encodeURIComponent(exp.filterTag)}`}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E2D9C9] bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_-22px_rgba(15,42,46,0.28)] ${
                  idx === 6 ? "md:col-span-2 lg:col-span-3 lg:flex-row" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#E5DCCD] ${
                    idx === 6 ? "aspect-[16/10] lg:w-1/2 lg:aspect-auto lg:min-h-[280px]" : "aspect-[4/3]"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={exp.image}
                    alt={exp.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-[#FAF7F2]/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#141210]">
                    <Clock className="h-3 w-3 text-[#8F703B]" />
                    {exp.durationHint}
                  </span>
                </div>
                <div className={`flex flex-1 flex-col p-6 ${idx === 6 ? "lg:p-10 lg:justify-center" : ""}`}>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#141210] group-hover:text-[#8F703B] transition-colors">
                    {exp.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C544B] flex-1">
                    {exp.description}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#141210] group-hover:text-[#8F703B] transition-colors">
                    <span>View Matching Packages</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Desert Regions */}
        <section className="pt-8 border-t border-[#E2D9C9]">
          <header className="max-w-3xl mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F703B]">
              Desert Landscapes
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#141210]">
              Featured Desert Regions
            </h2>
            <p className="mt-3 text-base text-[#5C544B]">
              Filter across Arabian Desert routes (AED base) and Thar Desert routes (INR base).
            </p>
          </header>

          <DestinationsBrowser destinations={regions} />
        </section>
      </div>
    </div>
  );
}
