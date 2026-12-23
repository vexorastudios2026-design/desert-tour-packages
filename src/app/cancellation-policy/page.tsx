import { PLACEHOLDER_CONTACT } from "@/lib/utils";

export const metadata = {
  title: "Cancellation & Refund Policy (Draft Template)",
};

export default function CancellationPolicyPage() {
  return (
    <article className="bg-[#FAF7F2] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-xl border border-[#E5C597] bg-[#FFF8EB] px-4 py-3 text-xs leading-relaxed text-[#8C5613]">
          <strong>DRAFT TEMPLATE NOTICE:</strong> This Cancellation &amp; Refund Policy is
          an illustrative placeholder template. Replace sample windows, fee percentages,
          weather rescheduling rules, and timelines with verified supplier policies approved
          by legal counsel prior to launch.
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141210]">
          Cancellation &amp; Refund Policy
        </h1>
        <p className="text-xs text-[#7A7064]">
          Draft Template Edition · Entity: {PLACEHOLDER_CONTACT.legalEntity}
        </p>

        <div className="overflow-x-auto rounded-2xl border border-[#E2D9C9] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F2ECE2] text-[11px] uppercase tracking-[0.12em] text-[#141210]">
              <tr>
                <th className="px-5 py-3">Notice Before Tour Departure</th>
                <th className="px-5 py-3">Illustrative Refund Eligibility (Placeholder)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6DDD0] text-[#3A342D]">
              <tr>
                <td className="px-5 py-3.5">7+ days prior to scheduled pickup</td>
                <td className="px-5 py-3.5">Full or 90% refund (sample — confirm supplier rule)</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5">48 hours – 6 days prior</td>
                <td className="px-5 py-3.5">50% refund or free date reschedule (sample)</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5">24 – 48 hours prior</td>
                <td className="px-5 py-3.5">25% refund (sample policy)</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5">Less than 24 hours / No-show</td>
                <td className="px-5 py-3.5">Non-refundable (sample policy)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <section className="space-y-4 text-sm leading-relaxed text-[#3A342D]">
          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            Weather &amp; Sandstorm Safety Cancellations
          </h2>
          <p>
            Desert safaris, overnight camps, and morning/evening dune tours depend on safe
            visibility and wind conditions. If a tour is suspended by the operator or local
            authorities due to severe weather or sandstorms, specify clearly whether guests
            receive a complimentary reschedule or full refund (placeholder rule — confirm with
            each partner camp before launch).
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            Refund Method &amp; Settlement Timeline
          </h2>
          <p>
            In live operation, approved refunds are issued strictly to the original payment
            method within the gateway&apos;s standard settlement timeline (typically 5–10
            business days; insert exact SLA before launch). No real charges or refunds occur
            in DEMO PAYMENT MODE.
          </p>

          <h2 className="font-display text-2xl font-medium text-[#141210] pt-2">
            How to Request Cancellation
          </h2>
          <p>
            Submit cancellation or rescheduling requests referencing your Booking Reference
            number to <code>{PLACEHOLDER_CONTACT.supportEmail}</code> (placeholder email) or
            escalate concerns to our Grievance Officer at{" "}
            <code>{PLACEHOLDER_CONTACT.grievanceOfficer.email}</code>.
          </p>
        </section>
      </div>
    </article>
  );
}
