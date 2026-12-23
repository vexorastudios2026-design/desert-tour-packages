"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Compass, Search, Users } from "lucide-react";
import { DESERT_EXPERIENCES } from "@/lib/seed-data";

export function HeroSearchBar() {
  const router = useRouter();
  const [category, setCategory] = useState("all");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("2");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (date) params.set("date", date);
    if (travellers) params.set("travellers", travellers);
    router.push(`/packages${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full max-w-4xl rounded-2xl sm:rounded-full border border-white/20 bg-[#FAF7F2]/96 p-2.5 sm:p-2 backdrop-blur-md"
    >
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
        <label className="sm:col-span-4 flex items-center gap-3 px-4 py-2.5 sm:border-r border-[#E2D9C9] cursor-pointer">
          <Compass className="h-4 w-4 text-[#8F703B] shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#7A7064]">
              Desert Experience
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-[#141210] focus:outline-none cursor-pointer truncate"
            >
              <option value="all">All desert tours</option>
              {DESERT_EXPERIENCES.map((exp) => (
                <option key={exp.slug} value={exp.filterTag}>
                  {exp.title}
                </option>
              ))}
            </select>
          </div>
        </label>

        <label className="sm:col-span-3 flex items-center gap-3 px-4 py-2.5 sm:border-r border-[#E2D9C9] cursor-pointer">
          <Calendar className="h-4 w-4 text-[#8F703B] shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#7A7064]">
              Preferred Date
            </span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-[#141210] focus:outline-none cursor-pointer"
            />
          </div>
        </label>

        <label className="sm:col-span-3 flex items-center gap-3 px-4 py-2.5 cursor-pointer">
          <Users className="h-4 w-4 text-[#8F703B] shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#7A7064]">
              Guests
            </span>
            <select
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-[#141210] focus:outline-none cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                <option key={n} value={String(n)}>
                  {n} {n === 1 ? "Guest" : "Guests"}
                </option>
              ))}
            </select>
          </div>
        </label>

        <div className="sm:col-span-2 px-1 sm:px-0">
          <button
            type="submit"
            className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-full bg-[#141210] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#8F703B]"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
          </button>
        </div>
      </div>
    </form>
  );
}
