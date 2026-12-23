"use client";

import React, { useMemo, useState } from "react";
import { FilterX, Search, SlidersHorizontal } from "lucide-react";
import { useCurrency } from "./CurrencyProvider";
import { PackageCard } from "./PackageCard";
import { convertAmount, getExchangeRateLabel } from "@/lib/currency";
import { DESERT_EXPERIENCES } from "@/lib/seed-data";
import type { Destination, TravelPackage } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PackagesBrowser({
  packages,
  destinations,
  initialRegion = "ALL",
  initialDestination = "all",
  initialCategory = "all",
  initialSearch = "",
}: {
  packages: TravelPackage[];
  destinations: Destination[];
  initialRegion?: string;
  initialDestination?: string;
  initialCategory?: string;
  initialSearch?: string;
}) {
  const { currency } = useCurrency();
  const [region, setRegion] = useState<string>(
    initialRegion === "INDIA" || initialRegion === "UAE" ? initialRegion : "ALL"
  );
  const [destination, setDestination] = useState<string>(initialDestination || "all");
  const [category, setCategory] = useState<string>(initialCategory || "all");
  const [search, setSearch] = useState<string>(initialSearch || "");
  const [sortBy, setSortBy] = useState<"featured" | "price_asc" | "price_desc" | "duration">(
    "featured"
  );

  const categories = useMemo(() => {
    const set = new Set<string>(DESERT_EXPERIENCES.map((e) => e.filterTag));
    packages.forEach((p) => p.category_tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [packages]);

  const filtered = useMemo(() => {
    let list = [...packages];
    if (region === "INDIA" || region === "UAE") {
      list = list.filter((p) => p.region === region);
    }
    if (destination !== "all") {
      list = list.filter((p) => p.destination_slug === destination);
    }
    if (category !== "all") {
      list = list.filter((p) => p.category_tags.includes(category));
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.destination_name.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          p.short_description.toLowerCase().includes(q) ||
          p.category_tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    list.sort((a, b) => {
      if (sortBy === "price_asc") {
        return (
          convertAmount(a.adult_price_base, a.base_currency, currency) -
          convertAmount(b.adult_price_base, b.base_currency, currency)
        );
      }
      if (sortBy === "price_desc") {
        return (
          convertAmount(b.adult_price_base, b.base_currency, currency) -
          convertAmount(a.adult_price_base, a.base_currency, currency)
        );
      }
      if (sortBy === "duration") {
        return a.duration_days - b.duration_days;
      }
      return (
        Number(b.is_featured) - Number(a.is_featured) ||
        Number(b.is_popular) - Number(a.is_popular)
      );
    });

    return list;
  }, [packages, region, destination, category, search, sortBy, currency]);

  const resetFilters = () => {
    setRegion("ALL");
    setDestination("all");
    setCategory("all");
    setSearch("");
    setSortBy("featured");
  };

  const hasFilters =
    region !== "ALL" ||
    destination !== "all" ||
    category !== "all" ||
    search.trim() !== "";

  return (
    <div>
      {/* Experience Quick Filter Pills */}
      <div className="mb-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={cn(
            "cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors",
            category === "all"
              ? "border-[#141210] bg-[#141210] text-[#FAF7F2]"
              : "border-[#E2D9C9] bg-white text-[#5C544B] hover:border-[#141210] hover:text-[#141210]"
          )}
        >
          All Experiences
        </button>
        {DESERT_EXPERIENCES.map((exp) => (
          <button
            key={exp.slug}
            type="button"
            onClick={() => setCategory(exp.filterTag)}
            className={cn(
              "cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors",
              category === exp.filterTag
                ? "border-[#8F703B] bg-[#8F703B] text-white"
                : "border-[#E2D9C9] bg-white text-[#5C544B] hover:border-[#8F703B] hover:text-[#141210]"
            )}
          >
            {exp.shortTitle}
          </button>
        ))}
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-2xl border border-[#E2D9C9] bg-white p-4 sm:p-5 mb-8 shadow-[0_8px_30px_-24px_rgba(15,42,46,0.22)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-center">
          <div className="lg:col-span-4 relative">
            <Search className="h-4 w-4 text-[#7A7064] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search safaris, camps, sunrise tours..."
              className="w-full rounded-full border border-[#E2D9C9] bg-[#FAF7F2] pl-10 pr-4 py-2.5 text-sm text-[#141210] placeholder:text-[#8E8273] focus:border-[#141210] focus:outline-none"
            />
          </div>

          <div className="lg:col-span-2">
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              aria-label="Filter by desert region"
              className="w-full rounded-full border border-[#E2D9C9] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#141210] focus:border-[#141210] focus:outline-none cursor-pointer"
            >
              <option value="all">All desert regions</option>
              {destinations.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by desert experience"
              className="w-full rounded-full border border-[#E2D9C9] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#141210] focus:border-[#141210] focus:outline-none cursor-pointer"
            >
              <option value="all">All categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <div className="relative">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#7A7064] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                aria-label="Sort packages"
                className="w-full rounded-full border border-[#E2D9C9] bg-[#FAF7F2] pl-9 pr-4 py-2.5 text-sm text-[#141210] focus:border-[#141210] focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="duration">Duration: Shortest</option>
              </select>
            </div>
          </div>

          <div className="lg:col-span-2 flex items-center justify-end gap-1.5">
            {(["ALL", "UAE", "INDIA"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRegion(tab)}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors",
                  region === tab
                    ? "bg-[#141210] text-[#FAF7F2]"
                    : "bg-[#F2ECE2] text-[#5C544B] hover:text-[#141210]"
                )}
              >
                {tab === "ALL" ? "All" : tab === "UAE" ? "UAE" : "India"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#E6DDD0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C544B]">
          <span>
            Showing <strong className="text-[#141210]">{filtered.length}</strong> sample desert{" "}
            {filtered.length === 1 ? "package" : "packages"} in{" "}
            <strong className="text-[#141210]">{currency}</strong> · Converted estimates use
            configured sample rate {getExchangeRateLabel()} (replace before live launch).
          </span>
          {hasFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer inline-flex items-center gap-1 font-semibold text-[#8F703B] hover:underline"
            >
              <FilterX className="h-3.5 w-3.5" />
              <span>Reset filters</span>
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D2C5B0] bg-white/70 px-6 py-16 text-center">
          <h3 className="font-display text-3xl text-[#141210]">
            No matching desert packages found
          </h3>
          <p className="mt-2 text-sm text-[#5C544B]">
            Try clearing your search or choosing another desert experience category.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer mt-5 rounded-full bg-[#141210] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white"
          >
            Show All Desert Packages
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      )}
    </div>
  );
}
