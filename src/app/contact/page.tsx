import { Clock, Mail, MapPin, MessageCircle, Phone, Shield } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { DESERT_EXPERIENCES } from "@/lib/seed-data";
import { getWhatsAppUrl, PLACEHOLDER_CONTACT } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact SAMPLE DESERT for desert tour package enquiries, custom private desert trips, or grievance redressal (placeholder contact details).",
};

export default function ContactPage() {
  const interests = DESERT_EXPERIENCES.map((e) => e.title);

  return (
    <div className="bg-[#FAF7F2] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F703B]">
            Contact Desk • Placeholder Business Details
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-medium text-[#141210]">
            Plan Your Desert Tour
          </h1>
          <p className="mt-3 text-base text-[#5C544B]">
            All legal names, phone numbers, email addresses, and office details below are
            clearly marked placeholders — replace them with verified business information
            before launch.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#141210] text-[#FAF7F2] p-7 space-y-5">
              <div>
                <h2 className="font-display text-2xl font-medium">Desert Reservations Desk</h2>
                <p className="text-xs text-[#D4B77A] mt-1">{PLACEHOLDER_CONTACT.legalEntity}</p>
              </div>
              <ul className="space-y-4 text-sm text-[#DCD3C5]">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#D4B77A] mt-1 shrink-0" />
                  <span>{PLACEHOLDER_CONTACT.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#D4B77A] shrink-0" />
                  <a href={`mailto:${PLACEHOLDER_CONTACT.email}`} className="hover:text-white">
                    {PLACEHOLDER_CONTACT.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#D4B77A] shrink-0" />
                  <span className="tabular-nums">{PLACEHOLDER_CONTACT.phoneDisplay}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[#D4B77A] shrink-0" />
                  <span>{PLACEHOLDER_CONTACT.hours}</span>
                </li>
              </ul>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2F5E4E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#244A3D] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp (Placeholder)</span>
                </a>
                <a
                  href={`mailto:${PLACEHOLDER_CONTACT.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#463D32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF7F2] hover:border-[#D4B77A] transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Desk</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2D9C9] bg-white p-6 space-y-2.5 text-sm text-[#3A342D]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#8F703B]">
                <Shield className="h-4 w-4" />
                <span>Grievance Officer (Placeholder)</span>
              </div>
              <p className="font-semibold text-[#141210]">
                {PLACEHOLDER_CONTACT.grievanceOfficer.name}
              </p>
              <p className="text-xs text-[#7A7064]">
                {PLACEHOLDER_CONTACT.grievanceOfficer.designation}
              </p>
              <p className="text-xs">
                Email:{" "}
                <a
                  href={`mailto:${PLACEHOLDER_CONTACT.grievanceOfficer.email}`}
                  className="underline text-[#141210]"
                >
                  {PLACEHOLDER_CONTACT.grievanceOfficer.email}
                </a>
              </p>
              <p className="text-xs">Phone: {PLACEHOLDER_CONTACT.grievanceOfficer.phone}</p>
              <p className="text-xs text-[#7A7064] pt-1">
                {PLACEHOLDER_CONTACT.grievanceOfficer.responseTimeline}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm interests={interests} />
          </div>
        </div>
      </div>
    </div>
  );
}
