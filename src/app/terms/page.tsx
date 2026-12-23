import { PLACEHOLDER_CONTACT } from "@/lib/utils";

export const metadata = {
  title: "Terms & Conditions (Draft Template)",
};

export default function TermsPage() {
  return (
    <article className="bg-[#FAF7F2] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-xl border border-[#E5C597] bg-[#FFF8EB] px-4 py-3 text-xs leading-relaxed text-[#8C5613]">
          <strong>DRAFT TEMPLATE NOTICE:</strong> These Terms &amp; Conditions are a draft
          placeholder template only. Review with qualified legal counsel and insert real
          business registration, governing law, and supplier terms prior to launch.
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141210]">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-[#7A7064]">
          Draft Template Edition · Entity: {PLACEHOLDER_CONTACT.legalEntity}
        </p>

        <section className="space-y-4 text-sm leading-relaxed text-[#3A342D]">
          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            1. Scope &amp; Demo Preview Notice
          </h2>
          <p>
            This website exclusively lists desert tour packages (safaris, camping stays,
            morning and evening dune tours, private desert experiences, premium adventures,
            and family desert packages). In this preview build, all packages, dates,
            camp/vehicle names, and prices are illustrative placeholders; no real bookings or
            financial transactions occur.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            2. Pricing, Currencies &amp; Taxes
          </h2>
          <p>
            Every package retains its stored base currency (<code>AED</code> or{" "}
            <code>INR</code>). Converted prices use a configurable sample rate carried from
            the approved reference project and are clearly marked as estimates until
            confirmed. Applicable taxes (GST / VAT) and optional upgrades must be itemized
            upfront prior to collecting live payment — zero hidden charges may be added after
            checkout confirmation.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            3. Booking Confirmation
          </h2>
          <p>
            Submitting an enquiry or booking request does not constitute a confirmed
            reservation. A booking is confirmed only after verified payment receipt (where
            applicable) and written supplier confirmation of date, pickup zone, and vehicle
            or camp availability.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            4. Guest Obligations &amp; Desert Safety
          </h2>
          <p>
            Guests must follow licensed driver and camp staff instructions, wear seatbelts
            during 4×4 dune segments, and disclose pregnancy, infant travel, severe back or
            heart conditions, or mobility needs in advance so calm bypass options can be
            arranged. Carrying valid government ID or travel documents remains the
            guest&apos;s responsibility.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            5. Disclaimers &amp; Limitation of Liability
          </h2>
          <p>
            [Insert counsel-approved limitation of liability, force majeure / sandstorm
            rescheduling clause, third-party camp operator responsibility wording, and
            indemnity provisions before going live.]
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            6. Governing Law &amp; Jurisdiction
          </h2>
          <p>
            [Insert governing law — e.g., Laws of India / applicable UAE jurisdiction — and
            designated courts after confirming the legal entity&apos;s place of registration.]
          </p>
        </section>
      </div>
    </article>
  );
}
