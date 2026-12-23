"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm({ interests }: { interests: string[] }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destinationInterest, setDestinationInterest] = useState("General Desert Enquiry");
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [refNo, setRefNo] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentAccepted) {
      setStatus("error");
      setFeedback("Please tick the consent checkbox agreeing to our Privacy Policy.");
      return;
    }
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          destinationInterest,
          message,
          consentAccepted,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please review your details and try again.");
        return;
      }
      setStatus("success");
      setRefNo(data.refNo || "");
      setFeedback(data.message || "Demo enquiry recorded.");
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setConsentAccepted(false);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E2D9C9] bg-white p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-display text-3xl font-medium text-[#141210]">
          Send a Desert Tour Enquiry
        </h2>
        <p className="text-xs text-[#7A7064] mt-1">
          Demo form — saves locally to the admin dashboard enquiries list. No real email is
          sent until an email provider is configured.
        </p>
      </div>

      {status === "success" ? (
        <div className="rounded-xl border border-[#B9DDD0] bg-[#EEF7F3] p-4 text-sm text-[#1F5144] flex items-start gap-2.5">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold">Enquiry Recorded ({refNo})</div>
            <p className="text-xs mt-0.5">{feedback}</p>
          </div>
        </div>
      ) : null}

      {status === "error" ? (
        <div className="rounded-xl border border-[#E6B3A3] bg-[#FDF1ED] p-3 text-xs text-[#8F3519]">
          {feedback}
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#141210] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-[#E2D9C9] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#141210] focus:border-[#141210] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#141210] mb-1.5">
            Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#E2D9C9] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#141210] focus:border-[#141210] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#141210] mb-1.5">
            WhatsApp / Phone <span className="font-normal text-[#7A7064]">(Optional)</span>
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+00 000 000 0000"
            className="w-full rounded-xl border border-[#E2D9C9] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#141210] focus:border-[#141210] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#141210] mb-1.5">
            Desert Experience Interest
          </label>
          <select
            value={destinationInterest}
            onChange={(e) => setDestinationInterest(e.target.value)}
            className="w-full rounded-xl border border-[#E2D9C9] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#141210] focus:border-[#141210] focus:outline-none"
          >
            <option value="General Desert Enquiry">General Desert Enquiry</option>
            {interests.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#141210] mb-1.5">
            Message *
          </label>
          <textarea
            rows={4}
            required
            minLength={10}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Preferred travel date, number of adults/children, and desert experience preferences..."
            className="w-full rounded-xl border border-[#E2D9C9] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#141210] focus:border-[#141210] focus:outline-none"
          />
        </div>
      </div>

      {/* DPDP Act Explicit Unchecked Consent */}
      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#5C544B] cursor-pointer">
        <input
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#8F703B] cursor-pointer"
        />
        <span>
          I consent to the collection and storage of these details strictly to respond to my
          desert tour enquiry, as described in the{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-[#141210] underline underline-offset-2 hover:text-[#8F703B]"
          >
            Privacy Policy
          </Link>
          . I understand I can withdraw consent or request erasure at any time. *
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "loading"}
        className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#8F703B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#745829] transition-colors disabled:opacity-60"
      >
        <Send className="h-3.5 w-3.5" />
        <span>{status === "loading" ? "Submitting..." : "Submit Demo Enquiry"}</span>
      </button>
    </form>
  );
}
