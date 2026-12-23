import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Compass,
  Globe2,
  MessageCircle,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { DesertGallery } from "@/components/DesertGallery";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PackageCard } from "@/components/PackageCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { listPackages } from "@/lib/db";
import {
  DESERT_EXPERIENCES,
  DESERT_FAQS,
  DESERT_GALLERY,
  SUPPLIED_REVIEWS,
} from "@/lib/seed-data";
import { getWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const allPackages = listPackages();
  const featuredPackages = allPackages.filter((p) => p.is_featured).slice(0, 6);

  return (
    <div className="bg-[#FAF7F2]">
      {/* 1. FULL-SCREEN CINEMATIC HERO */}
      <section className="relative min-h-[92vh] sm:min-h-[96vh] flex items-end overflow-hidden bg-[#141210]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-desert.jpg"
          alt="Layered copper-red Arabian desert sand dunes glowing softly at sunset"
          className="animate-hero-drift absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/36 to-[#141210]/38" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-36 sm:pt-44 pb-10 sm:pb-16">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-3 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4B77A]">
              <span className="h-px w-8 bg-[#D4B77A]/80" aria-hidden="true" />
              <span>Golden Dunes · Timeless Journeys</span>
            </div>

            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[62px] font-semibold leading-[1.08] text-[#FAF7F2]">
              Desert Journeys Shaped by{" "}
              <span className="text-[#E8D5B0]">Silence &amp; Sunset.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#E6DDD0]/92 font-normal">
              Private dune drives, starlight tent camps, unhurried dawn and golden-hour tours,
              and family desert experiences curated across Arabian and Thar sandscapes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/packages"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4B77A] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141210] transition-colors hover:bg-[#FAF7F2]"
              >
                <span>Explore Packages</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/checkout"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF7F2]/50 bg-[#141210]/30 backdrop-blur-xs px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:border-[#D4B77A] hover:text-[#D4B77A]"
              >
                <span>Book Now</span>
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#E6DDD0] hover:text-[#D4B77A] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#D4B77A]" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          <div className="mt-9 sm:mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <HeroSearchBar />
            <div className="hidden lg:flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#D8CEBE]/80 shrink-0 pb-3">
              <span>Scroll</span>
              <span className="h-px w-10 bg-[#D4B77A]/70" aria-hidden="true" />
            </div>
          </div>

          <p className="mt-3 text-[11px] text-[#CFC5B5]/80">
            Demo Preview: Switch between ₹ INR and AED <bdi dir="rtl">د.إ</bdi> in the header
            to update displayed sample estimates.
          </p>
        </div>
      </section>

      {/* 2. FEATURED DESERT PACKAGES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-14">
            <div>
              <div className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8F703B]">
                <span className="h-px w-7 bg-[#B9975B]" aria-hidden="true" />
                <span>Signature Collection · Sample Pricing</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#141210] leading-[1.1]">
                Featured Desert Packages
              </h2>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141210] border-b border-[#B9975B] pb-1.5 hover:text-[#8F703B] transition-colors self-start sm:self-auto"
            >
              <span>View All {allPackages.length} Packages</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredPackages.map((pkg, i) => (
            <ScrollReveal key={pkg.slug} delayMs={(i % 3) * 80}>
              <PackageCard pkg={pkg} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 3. WHY CHOOSE US — OBSIDIAN CHARCOAL ARCHITECTURAL BAND */}
      <section className="bg-[#141210] text-[#FAF7F2] py-24 sm:py-28 border-y border-[#2A251F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl mb-16">
              <div className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4B77A]">
                <span className="h-px w-7 bg-[#D4B77A]" aria-hidden="true" />
                <span>Our Philosophy</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold leading-[1.12] text-[#FAF7F2]">
                Crafted for unhurried calm, transparent pricing, and{" "}
                <span className="text-[#E8D5B0]">quiet precision.</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#2A251F]">
            {[
              {
                num: "01",
                icon: Globe2,
                title: "INR & AED Clarity",
                desc: "Every package preserves its original base currency with upfront estimates and explicit disclosure — zero hidden charges.",
              },
              {
                num: "02",
                icon: ShieldCheck,
                title: "Server-Verified Booking",
                desc: "Prices are recalculated server-side at checkout, consent is validated, and no card, CVV, or OTP data is collected directly.",
              },
              {
                num: "03",
                icon: Sun,
                title: "Thoughtful Desert Pacing",
                desc: "Itineraries timed around cool dawn and golden-hour light, with gentle bypass routes available for families and elders.",
              },
              {
                num: "04",
                icon: Compass,
                title: "Exclusively Desert",
                desc: "Focused solely on desert safaris, tented camps, sunrise and evening tours, private setups, expeditions, and family trips.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.num} delayMs={idx * 70}>
                  <div
                    className={`py-10 sm:px-7 border-b border-[#2A251F] lg:border-b-0 ${
                      idx > 0 ? "lg:border-l lg:border-[#2A251F]" : "lg:pl-0"
                    } ${idx === 3 ? "lg:pr-0" : ""}`}
                  >
                    <div className="flex items-center justify-between mb-8">
                      <span className="text-[11px] font-medium tracking-[0.22em] text-[#D4B77A] tabular-nums">
                        {item.num}
                      </span>
                      <Icon className="h-4.5 w-4.5 text-[#B9975B]" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-display text-2xl sm:text-[26px] font-medium text-[#FAF7F2]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-relaxed text-[#B9AB96]">
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DEDICATED DESERT EXPERIENCES — EDITORIAL MONOGRAPH LIST */}
      <section className="bg-[#F2ECE2] border-b border-[#E2D9C9] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-16">
              <div>
                <div className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8F703B]">
                  <span className="h-px w-7 bg-[#B9975B]" aria-hidden="true" />
                  <span>Seven Signature Experiences</span>
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#141210] leading-[1.1]">
                  Desert Experiences
                </h2>
              </div>
              <Link
                href="/experiences"
                className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141210] border-b border-[#B9975B] pb-1.5 hover:text-[#8F703B] transition-colors self-start sm:self-auto"
              >
                <span>Explore Full Guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-[#DDD3C1] border-y border-[#DDD3C1]">
            {DESERT_EXPERIENCES.map((exp, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <ScrollReveal key={exp.slug}>
                  <Link
                    href={`/packages?category=${encodeURIComponent(exp.filterTag)}`}
                    className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-10 sm:py-12 items-center"
                  >
                    <div
                      className={`lg:col-span-5 overflow-hidden rounded-xl border border-[#DDD3C1] bg-[#1D1A16] aspect-[16/10] ${
                        reversed ? "lg:order-2" : ""
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={exp.image}
                        alt={exp.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div
                      className={`lg:col-span-7 space-y-4 ${
                        reversed ? "lg:order-1 lg:pr-6" : "lg:pl-6"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F703B]">
                        <span className="tabular-nums">
                          {String(idx + 1).padStart(2, "0")} / 07
                        </span>
                        <span className="h-px w-6 bg-[#B9975B]" aria-hidden="true" />
                        <span className="inline-flex items-center gap-1.5 text-[#5C544B]">
                          <Clock className="h-3 w-3 text-[#8F703B]" />
                          {exp.durationHint}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#141210] leading-[1.12] group-hover:text-[#8F703B] transition-colors">
                        {exp.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C544B] max-w-xl">
                        {exp.description}
                      </p>

                      <div className="pt-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141210] group-hover:text-[#8F703B] transition-colors">
                        <span>View Matching Packages</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL IMAGE GALLERY */}
      <section
        id="gallery"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28 scroll-mt-20"
      >
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-14">
            <div>
              <div className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8F703B]">
                <span className="h-px w-7 bg-[#B9975B]" aria-hidden="true" />
                <span>Visual Monograph</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#141210] leading-[1.1]">
                Desert Gallery
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#5C544B] max-w-sm">
              Select any plate to inspect it full-frame. Photographer attributions are
              preserved for every licensed image in the collection.
            </p>
          </div>
        </ScrollReveal>

        <DesertGallery items={DESERT_GALLERY} />
      </section>

      {/* 6. CUSTOMER REVIEWS (DEMO PLACEHOLDER LAYOUT — NO FAKE RATINGS) */}
      <section className="bg-[#F2ECE2] border-y border-[#E2D9C9] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-14">
              <div>
                <div className="inline-flex items-center border border-[#D4B77A] bg-[#FAF7F2] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8F703B]">
                  <span>Demo Placeholder · Not Real Reviews</span>
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#141210] leading-[1.1]">
                  Guest Reflections
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-[#5C544B] max-w-sm">
                Layout preview cards only — zero star ratings or verified badges are shown.
                Replace every placeholder card with genuine, verified guest feedback before
                live launch.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUPPLIED_REVIEWS.map((review, idx) => (
              <ScrollReveal key={review.id} delayMs={idx * 80}>
                <blockquote className="flex h-full flex-col justify-between rounded-xl border border-[#DDD3C1] bg-[#FAF7F2] p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                      <span className="inline-flex items-center border border-[#D4B77A] bg-[#F5EFE4] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8F703B]">
                        {review.isPlaceholder ? "Demo Placeholder — Not Real" : "Guest Review"}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#7A7064]">
                        {review.travelDateLabel}
                      </span>
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#2B2620]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-8 pt-5 border-t border-[#E2D9C9]">
                    <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#141210]">
                      {review.name}
                    </div>
                    <div className="text-xs text-[#6B6257] mt-1">
                      {review.location} · {review.packageTitle}
                    </div>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
        <ScrollReveal>
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8F703B]">
              <span className="h-px w-6 bg-[#B9975B]" aria-hidden="true" />
              <span>Planning Essentials</span>
              <span className="h-px w-6 bg-[#B9975B]" aria-hidden="true" />
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#141210]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-[#5C544B] max-w-md mx-auto">
              Clear guidance on seasonal comfort, attire, dual-currency estimates, family
              safety, and booking confirmation.
            </p>
          </div>
        </ScrollReveal>

        <FaqAccordion items={DESERT_FAQS} />
      </section>

      {/* 8. FINAL BOOKING & WHATSAPP CONCIERGE CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 sm:pb-28">
        <ScrollReveal>
          <div className="rounded-2xl bg-[#141210] border border-[#2A251F] px-6 py-16 sm:px-14 sm:py-20 text-center text-[#FAF7F2]">
            <div className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4B77A]">
              <span className="h-px w-7 bg-[#D4B77A]" aria-hidden="true" />
              <span>Private Concierge</span>
              <span className="h-px w-7 bg-[#D4B77A]" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold max-w-2xl mx-auto leading-[1.12]">
              Begin your journey across the{" "}
              <span className="text-[#E8D5B0]">quiet dunes.</span>
            </h2>
            <p className="mt-4 text-sm text-[#B9AB96] max-w-md mx-auto leading-relaxed">
              Explore every desert itinerary, reserve directly with live INR / AED estimates,
              or reach our concierge desk via WhatsApp.
            </p>

            <div className="mt-9 mb-12 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/checkout"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4B77A] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141210] transition-colors hover:bg-[#FAF7F2]"
              >
                <span>Book Your Desert Tour</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B9975B]/70 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#B9975B] hover:text-[#141210]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4B77A]" />
                <span>WhatsApp Enquiry</span>
              </a>
              <Link
                href="/packages"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#3B342B] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6DDD0] transition-colors hover:border-[#D4B77A] hover:text-[#FAF7F2]"
              >
                <span>All Packages</span>
              </Link>
            </div>

            <div className="pt-10 border-t border-[#2A251F]">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9282] mb-5">
                Seasonal Desert Dispatch (Demo — Local DB Only)
              </p>
              <NewsletterForm />
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
