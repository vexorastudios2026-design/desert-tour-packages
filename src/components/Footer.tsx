import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Shield } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { getExchangeRateLabel } from "@/lib/currency";
import { getWhatsAppUrl, PLACEHOLDER_CONTACT } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-[#141210] text-[#E6DDD0] border-t border-[#2A251F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 pb-16 border-b border-[#2A251F]">
          {/* Brand & Legal Entity */}
          <div className="space-y-5">
            <BrandLogo tone="light" showTagline />
            <p className="text-[13px] leading-relaxed text-[#B9AB96] max-w-xs">
              Exclusively curated desert safaris, starlight tent camps, morning and evening
              dune tours, private reserve dinners, and family desert experiences.
            </p>
            <div className="space-y-1.5 text-xs text-[#9E9282]">
              <p className="font-medium text-[#D4B77A]">{PLACEHOLDER_CONTACT.legalEntity}</p>
              <p className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#B9975B] mt-0.5 shrink-0" />
                <span>{PLACEHOLDER_CONTACT.address}</span>
              </p>
            </div>
            <div className="inline-flex items-center border border-[#352E25] px-3 py-1 text-[9px] uppercase tracking-[0.18em] text-[#D4B77A]">
              <span>Placeholder Identity · Demo Data</span>
            </div>
          </div>

          {/* Desert Experiences */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4B77A] mb-5">
              Desert Journeys
            </h3>
            <ul className="space-y-3 text-[13px] text-[#CFC5B5]">
              <li>
                <Link href="/packages" className="hover:text-[#FAF7F2] transition-colors">
                  All Desert Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/packages?category=Desert+Safari+Packages"
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Desert Safari Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/packages?category=Desert+Camping+Experiences"
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Desert Camping Experiences
                </Link>
              </li>
              <li>
                <Link
                  href="/packages?category=Private+Desert+Experiences"
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Private Desert Experiences
                </Link>
              </li>
              <li>
                <Link
                  href="/packages?category=Family+Desert+Packages"
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Family Desert Packages
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="hover:text-[#FAF7F2] transition-colors">
                  All 7 Desert Experiences
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Support */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4B77A] mb-5">
              Legal &amp; Support
            </h3>
            <ul className="space-y-3 text-[13px] text-[#CFC5B5]">
              <li>
                <Link href="/about" className="hover:text-[#FAF7F2] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FAF7F2] transition-colors">
                  Contact &amp; Enquiries
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#FAF7F2] transition-colors">
                  Privacy Policy (Draft Template)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#FAF7F2] transition-colors">
                  Terms &amp; Conditions (Draft)
                </Link>
              </li>
              <li>
                <Link href="/cancellation-policy" className="hover:text-[#FAF7F2] transition-colors">
                  Cancellation &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#FAF7F2] transition-colors">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Concierge & Grievance Officer */}
          <div className="space-y-5">
            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4B77A] mb-4">
                Placeholder Contact Desk
              </h3>
              <ul className="space-y-3 text-[13px] text-[#CFC5B5]">
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#B9975B] shrink-0" />
                  <a
                    href={`mailto:${PLACEHOLDER_CONTACT.email}`}
                    className="hover:text-[#FAF7F2] transition-colors"
                  >
                    {PLACEHOLDER_CONTACT.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#B9975B] shrink-0" />
                  <span className="tabular-nums text-xs">{PLACEHOLDER_CONTACT.phoneDisplay}</span>
                </li>
                <li className="pt-1.5">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#B9975B]/60 bg-[#1D1A16] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF7F2] hover:bg-[#B9975B] hover:text-[#141210] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#D4B77A]" />
                    <span>WhatsApp Concierge</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#2D2720] bg-[#1A1714] p-4 text-[11px] leading-relaxed text-[#B9AB96]">
              <div className="flex items-center gap-1.5 font-semibold text-[#D4B77A] uppercase tracking-[0.14em] text-[9px]">
                <Shield className="h-3 w-3" />
                <span>Grievance Officer (Placeholder)</span>
              </div>
              <p className="mt-1.5">{PLACEHOLDER_CONTACT.grievanceOfficer.name}</p>
              <p>
                Email:{" "}
                <a
                  href={`mailto:${PLACEHOLDER_CONTACT.grievanceOfficer.email}`}
                  className="underline hover:text-[#FAF7F2]"
                >
                  {PLACEHOLDER_CONTACT.grievanceOfficer.email}
                </a>
              </p>
              <p className="text-[#8E8273] mt-1">
                {PLACEHOLDER_CONTACT.grievanceOfficer.responseTimeline}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#9E9282] tracking-[0.04em]">
          <p>
            © {new Date().getFullYear()} {PLACEHOLDER_CONTACT.brandName} ({PLACEHOLDER_CONTACT.legalEntity}).
            Replace placeholders &amp; have legal templates reviewed before launch.
          </p>
          <p className="tabular-nums">
            Currencies: INR (₹) &amp; AED (<bdi dir="rtl">د.إ</bdi>) · Sample Rate: {getExchangeRateLabel()}
          </p>
        </div>
      </div>
    </footer>
  );
}
