import { PLACEHOLDER_CONTACT } from "@/lib/utils";

export const metadata = {
  title: "Privacy Policy (Draft Template)",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-[#FAF7F2] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-xl border border-[#E5C597] bg-[#FFF8EB] px-4 py-3 text-xs leading-relaxed text-[#8C5613]">
          <strong>DRAFT TEMPLATE NOTICE:</strong> This Privacy Policy is a draft template
          requiring review and approval by qualified legal counsel (including under India&apos;s
          Digital Personal Data Protection Act, 2023 &amp; Rules, IT Rules, and UAE PDPL where
          applicable) and replacement of all placeholder entity details before live launch.
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141210]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#7A7064]">
          Draft Template Edition · Entity: {PLACEHOLDER_CONTACT.legalEntity}
        </p>

        <section className="space-y-4 text-sm leading-relaxed text-[#3A342D]">
          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            1. Data We Collect (Data Minimization)
          </h2>
          <p>
            We collect only the personal data strictly necessary to coordinate desert tour
            bookings and respond to enquiries: full name, email address, WhatsApp/mobile
            number, chosen travel date, adult/child guest counts, and optional special
            requests (e.g., dietary preferences or pickup notes). We do <strong>not</strong>{" "}
            collect card numbers, CVVs, banking passwords, government ID numbers, or OTPs
            directly through this website.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            2. Purpose of Processing &amp; Consent
          </h2>
          <p>
            Personal data submitted via booking, contact, or newsletter forms is processed
            solely on the basis of your explicit, affirmative consent (unchecked by default)
            to manage your booking request, respond to enquiries, or send seasonal desert
            updates if opted in.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            3. Retention &amp; Local Storage
          </h2>
          <p>
            In this demo build, submitted enquiries, sandbox bookings, and newsletter emails
            are stored strictly in the local SQLite database for evaluation. Before live
            operation, define clear retention schedules aligned with statutory tax/accounting
            obligations and delete data promptly once the stated purpose ends.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            4. Third-Party Services &amp; Embedded Trackers
          </h2>
          <p>
            This build loads <strong>no</strong> third-party advertising pixels, analytics
            trackers, chat widgets, or external map iframes. All desert photography is stored
            locally. Google Fonts (<code>Inter</code>) is bundled via Next.js font
            optimization. Future live integrations (e.g., Razorpay, Telr/Stripe UAE, Resend
            email, or managed database hosting) must be disclosed here with links to their
            respective privacy notices prior to launch.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            5. Cookies &amp; Preferences
          </h2>
          <p>
            We separate strictly necessary cookies from optional analytics/marketing cookies.
            Only strictly necessary first-party cookies are active by default:{" "}
            <code>sd_currency</code> (selected display currency: INR/AED),{" "}
            <code>sd_consent_necessary</code> (consent choice), and secure{" "}
            <code>httpOnly</code> tokens for demo receipts/admin login. Optional categories
            remain disabled unless explicitly enabled.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            6. Your Rights (DPDP Act, 2023)
          </h2>
          <p>
            Subject to applicable law, Data Principals may request access to a summary of
            personal data held, correction/updating of inaccurate details, erasure where
            retention is no longer required by law, withdrawal of consent at any time, and
            grievance redressal.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            7. Grievance Officer &amp; Contact (Placeholders)
          </h2>
          <p>
            <strong>Name:</strong> {PLACEHOLDER_CONTACT.grievanceOfficer.name}
            <br />
            <strong>Designation:</strong> {PLACEHOLDER_CONTACT.grievanceOfficer.designation}
            <br />
            <strong>Email:</strong>{" "}
            <code>{PLACEHOLDER_CONTACT.grievanceOfficer.email}</code>
            <br />
            <strong>Phone:</strong> {PLACEHOLDER_CONTACT.grievanceOfficer.phone}
            <br />
            <strong>Address:</strong> {PLACEHOLDER_CONTACT.address}
            <br />
            <strong>Timelines:</strong> {PLACEHOLDER_CONTACT.grievanceOfficer.responseTimeline}
          </p>
        </section>
      </div>
    </article>
  );
}
