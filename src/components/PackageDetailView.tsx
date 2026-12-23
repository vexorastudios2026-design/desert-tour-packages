"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Car,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Tent,
  X,
} from "lucide-react";
import { useCurrency } from "./CurrencyProvider";
import {
  calculateBookingPrice,
  formatCurrency,
  getExchangeRateLabel,
  getMinimumRooms,
} from "@/lib/currency";
import type { TravelPackage } from "@/lib/types";
import { cn, formatDateLong, getWhatsAppUrl } from "@/lib/utils";

export function PackageDetailView({ pkg }: { pkg: TravelPackage }) {
  const router = useRouter();
  const { currency } = useCurrency();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedDate, setSelectedDate] = useState(pkg.available_dates[0] || "2027-02-05");
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [rooms, setRooms] = useState(1);

  const minRooms = useMemo(
    () => getMinimumRooms(adults, pkg.max_guests_per_room),
    [adults, pkg.max_guests_per_room]
  );

  const effectiveRooms = Math.max(rooms, minRooms);

  const pricing = useMemo(
    () =>
      calculateBookingPrice({
        baseCurrency: pkg.base_currency,
        adultPriceBase: pkg.adult_price_base,
        childPriceBase: pkg.child_price_base,
        singleRoomSupplementBase: pkg.single_room_supplement_base,
        adults,
        children: childrenCount,
        rooms: effectiveRooms,
        selectedCurrency: currency,
      }),
    [pkg, adults, childrenCount, effectiveRooms, currency]
  );

  const handleBookNow = () => {
    const params = new URLSearchParams({
      package: pkg.slug,
      date: selectedDate,
      adults: String(adults),
      children: String(childrenCount),
      rooms: String(effectiveRooms),
    });
    router.push(`/checkout?${params.toString()}`);
  };

  const gallery = pkg.gallery.length ? pkg.gallery : ["/images/red-dunes-horizon.jpg"];
  const isOvernight = pkg.duration_nights > 0;
  const importantItems =
    pkg.important_info && pkg.important_info.length > 0
      ? pkg.important_info
      : [
          "Wear breathable layers, sunglasses, and comfortable footwear suited for soft sand.",
          "Bring a light jacket between November and February when desert evenings cool down quickly.",
          "Sample placeholder details — verify exact pickup windows, safety requirements, and applicable taxes prior to live booking.",
        ];

  return (
    <div className="bg-[#FAF7F2] pb-28 lg:pb-20">
      {/* Breadcrumb */}
      <div className="border-b border-[#E2D9C9] bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C544B]">
          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 font-medium text-[#141210] hover:text-[#8F703B] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Desert Packages</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2ECE2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8F703B]">
            Sample Data • Placeholder Pricing
          </span>
        </div>
      </div>

      {/* Header + Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="mb-7 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 text-xs mb-3">
            <span className="rounded-full bg-[#141210] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]">
              {pkg.region === "INDIA" ? "Thar Desert · India" : "Arabian Desert · UAE"}
            </span>
            <span className="inline-flex items-center gap-1 text-[#5C544B]">
              <MapPin className="h-3.5 w-3.5 text-[#8F703B]" />
              {pkg.destination_name}, {pkg.country}
            </span>
            <span className="text-[#C8C0B2]">•</span>
            <span className="inline-flex items-center gap-1 text-[#5C544B]">
              <Clock className="h-3.5 w-3.5 text-[#8F703B]" />
              {pkg.duration_label}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium text-[#141210] leading-[1.06]">
            {pkg.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#5C544B] leading-relaxed">
            {pkg.short_description}
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Image Gallery */}
            <div className="space-y-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2D9C9] bg-[#E5DCCD]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={gallery[activeImage] || gallery[0]}
                  alt={`${pkg.title} — photo ${activeImage + 1} of ${gallery.length}`}
                  className="h-full w-full object-cover"
                />
              </div>
              {gallery.length > 1 ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {gallery.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      className={cn(
                        "cursor-pointer relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition-all",
                        activeImage === idx
                          ? "border-[#8F703B] ring-2 ring-[#8F703B]/20"
                          : "border-transparent opacity-75 hover:opacity-100"
                      )}
                      aria-label={`View gallery photo ${idx + 1} for ${pkg.title}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Package Overview */}
            <section className="rounded-2xl border border-[#E2D9C9] bg-white p-6 sm:p-8">
              <h2 className="font-display text-3xl font-medium text-[#141210] mb-4">
                Package Overview
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#3A342D]">
                {pkg.full_description}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#E5DCCD] bg-[#FAF7F2] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#8F703B]">
                    <Tent className="h-4 w-4" />
                    <span>{isOvernight ? "Desert Camp Stay" : "Camp / Lounge Access"}</span>
                  </div>
                  <div className="mt-2 font-semibold text-[#141210]">{pkg.hotel_name}</div>
                  <div className="text-xs text-[#7A7064] mt-0.5">{pkg.hotel_category}</div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C544B]">
                    {pkg.hotel_description}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E5DCCD] bg-[#FAF7F2] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#8F703B]">
                    <Car className="h-4 w-4" />
                    <span>Vehicle &amp; Transfers</span>
                  </div>
                  <div className="mt-2 font-semibold text-[#141210]">{pkg.transport_mode}</div>
                  <div className="text-xs text-[#7A7064] mt-0.5">
                    Up to {pkg.max_guests_per_room} guests per unit
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C544B]">
                    {pkg.transport_description}
                  </p>
                </div>
              </div>
            </section>

            {/* Full Itinerary */}
            <section className="rounded-2xl border border-[#E2D9C9] bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                <h2 className="font-display text-3xl font-medium text-[#141210]">
                  Full Itinerary
                </h2>
                <span className="text-xs text-[#7A7064]">
                  Duration: {pkg.duration_label} · Times are illustrative placeholders
                </span>
              </div>
              <div className="space-y-5">
                {pkg.itinerary.map((step, idx) => (
                  <div
                    key={`${step.day}-${step.title}`}
                    className="flex gap-4 pb-5 border-b border-[#EFE9DE] last:border-0 last:pb-0"
                  >
                    <div className="flex min-w-16 h-10 px-2.5 shrink-0 items-center justify-center rounded-full bg-[#F2ECE2] text-[11px] font-bold text-[#141210] tabular-nums">
                      {step.label || `Step ${idx + 1}`}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#141210]">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#5C544B]">
                        {step.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Inclusions & Exclusions */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-[#E2D9C9] bg-white p-6">
                <h3 className="font-display text-2xl font-medium text-[#141210] mb-4">
                  Inclusions
                </h3>
                <ul className="space-y-2.5 text-sm text-[#3A342D]">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#2F5E4E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-[#E2D9C9] bg-white p-6">
                <h3 className="font-display text-2xl font-medium text-[#141210] mb-4">
                  Exclusions
                </h3>
                <ul className="space-y-2.5 text-sm text-[#5C544B]">
                  {pkg.exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="h-4 w-4 text-[#8F703B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Important Information */}
            <section className="rounded-2xl border border-[#E5D2AD] bg-[#FFF8EB]/70 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#8C5613] mb-4">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <h2 className="font-display text-2xl font-medium text-[#141210]">
                  Important Information
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#4A433A]">
                {importantItems.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8F703B] shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Sticky Pricing & Booking Widget */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#E2D9C9] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(15,42,46,0.3)]">
              <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#E6DDD0]">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#7A7064]">
                    Adult price ({currency})
                  </span>
                  <span className="text-3xl font-semibold text-[#141210] tabular-nums">
                    {formatCurrency(pricing.adultUnitDisplay, currency)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-[#7A7064]">
                    Child price
                  </span>
                  <span className="text-sm font-semibold text-[#141210] tabular-nums">
                    {formatCurrency(pricing.childUnitDisplay, currency)}
                  </span>
                </div>
              </div>

              {pricing.isConverted ? (
                <p className="mt-2.5 rounded-lg bg-[#FAF7F2] border border-[#E2D9C9] px-3 py-2 text-[11px] text-[#5C544B] leading-snug">
                  Original base rate:{" "}
                  <strong>{formatCurrency(pkg.adult_price_base, pkg.base_currency)}</strong> (
                  {pkg.base_currency}). Converted via configured sample rate{" "}
                  {getExchangeRateLabel()} — estimate until confirmed.
                </p>
              ) : (
                <p className="mt-2.5 text-[11px] text-[#7A7064]">
                  Displayed in base currency ({pkg.base_currency}). Sample placeholder pricing
                  — replace before launch.
                </p>
              )}

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141210] mb-2">
                    Preferred Travel Date
                  </label>
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D9C9] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#141210] focus:border-[#141210] focus:outline-none cursor-pointer"
                  >
                    {pkg.available_dates.map((d) => (
                      <option key={d} value={d}>
                        {formatDateLong(d)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2.5 rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] p-3.5">
                  <StepperRow
                    label="Adults"
                    sub="Age 12+"
                    value={adults}
                    onChange={(next) => {
                      setAdults(next);
                      const reqRooms = getMinimumRooms(next, pkg.max_guests_per_room);
                      if (rooms < reqRooms) setRooms(reqRooms);
                    }}
                    min={1}
                    max={16}
                  />
                  <StepperRow
                    label="Children"
                    sub="Age 2–11"
                    value={childrenCount}
                    onChange={setChildrenCount}
                    min={0}
                    max={12}
                  />
                  <StepperRow
                    label={isOvernight ? "Tents / Rooms" : "Vehicle Units"}
                    sub={`Min ${minRooms} unit(s)`}
                    value={effectiveRooms}
                    onChange={setRooms}
                    min={minRooms}
                    max={10}
                  />
                </div>
              </div>

              {/* Upfront Pricing Breakdown */}
              <div className="mt-5 space-y-2 text-xs text-[#5C544B] border-t border-[#E6DDD0] pt-4">
                <div className="flex justify-between tabular-nums">
                  <span>
                    {adults} Adult{adults > 1 ? "s" : ""} ×{" "}
                    {formatCurrency(pricing.adultUnitDisplay, currency)}
                  </span>
                  <span className="font-medium text-[#141210]">
                    {formatCurrency(pricing.adultsTotalDisplay, currency)}
                  </span>
                </div>
                {childrenCount > 0 ? (
                  <div className="flex justify-between tabular-nums">
                    <span>
                      {childrenCount} Child{childrenCount > 1 ? "ren" : ""} ×{" "}
                      {formatCurrency(pricing.childUnitDisplay, currency)}
                    </span>
                    <span className="font-medium text-[#141210]">
                      {formatCurrency(pricing.childrenTotalDisplay, currency)}
                    </span>
                  </div>
                ) : null}
                {pricing.roomSupplementDisplay > 0 ? (
                  <div className="flex justify-between tabular-nums">
                    <span>
                      {isOvernight ? "Solo tent/room supplement" : "Solo/private supplement"}
                    </span>
                    <span className="font-medium text-[#141210]">
                      {formatCurrency(pricing.roomSupplementDisplay, currency)}
                    </span>
                  </div>
                ) : null}
                <div className="flex justify-between text-[11px] text-[#7A7064]">
                  <span>Taxes (GST / VAT)</span>
                  <span>Confirm before launch</span>
                </div>
                <div className="flex justify-between items-baseline pt-2.5 border-t border-[#E6DDD0] text-sm font-semibold text-[#141210] tabular-nums">
                  <span>Total Estimate ({currency})</span>
                  <span className="text-lg">{formatCurrency(pricing.totalDisplay, currency)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleBookNow}
                className="cursor-pointer mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#141210] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#8F703B]"
              >
                <span>Book Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={getWhatsAppUrl(
                  `Hello SAMPLE DESERT, I have a question about "${pkg.title}" (DEMO).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full border border-[#B9975B]/80 bg-[#FAF7F2] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141210] hover:bg-[#F2ECE2] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#8F703B]" />
                <span>WhatsApp Enquiry (Placeholder)</span>
              </a>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#7A7064]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#2F5E4E]" />
                <span>Demo Payment Mode • No real charges</span>
              </div>
              <p className="mt-1 text-center text-[11px] text-[#7A7064]">
                Sample schedule — availability confirmed during live booking
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Sticky Mobile Book Now Bar */}
      <div className="no-print lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#E2D9C9] bg-white/95 backdrop-blur-md px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-18px_rgba(15,42,46,0.3)]">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div className="min-w-0">
            <span className="block text-[10px] uppercase tracking-[0.1em] text-[#7A7064]">
              Est. ({adults}A{childrenCount > 0 ? `, ${childrenCount}C` : ""} · {currency})
            </span>
            <span className="text-lg font-bold text-[#141210] tabular-nums">
              {formatCurrency(pricing.totalDisplay, currency)}
            </span>
          </div>
          <button
            type="button"
            onClick={handleBookNow}
            className="cursor-pointer inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#141210] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] active:scale-[0.98]"
          >
            <span>Book Now</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function StepperRow({
  label,
  sub,
  value,
  onChange,
  min,
  max,
}: {
  label: string;
  sub: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="text-xs font-semibold text-[#141210]">{label}</div>
        <div className="text-[10px] text-[#7A7064]">{sub}</div>
      </div>
      <div className="inline-flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="cursor-pointer flex h-7 w-7 items-center justify-center rounded-full border border-[#D2C5B0] bg-white text-[#141210] disabled:opacity-35"
          aria-label={`Decrease ${label}`}
        >
          <Minus className="h-3 w-3" />
        </button>
        <span className="w-6 text-center text-xs font-semibold tabular-nums text-[#141210]">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="cursor-pointer flex h-7 w-7 items-center justify-center rounded-full border border-[#D2C5B0] bg-white text-[#141210] disabled:opacity-35"
          aria-label={`Increase ${label}`}
        >
          <Plus className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
