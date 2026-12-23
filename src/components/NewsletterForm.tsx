"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (!consentAccepted) {
      setStatus("error");
      setFeedback("Please tick the consent box agreeing to the Privacy Policy first.");
      return;
    }
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), consentAccepted }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please enter a valid email address and confirm consent.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "Subscribed in demo preview.");
      setEmail("");
      setConsentAccepted(false);
    } catch {
      setStatus("error");
      setFeedback("Unable to subscribe right now. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto space-y-3.5">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          aria-label="Email address for seasonal desert updates"
          className="flex-1 rounded-full border border-[#352E25] bg-[#1D1A16] px-5 py-3.5 text-sm text-[#FAF7F2] placeholder:text-[#8E8273] focus:border-[#D4B77A] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-[#B9975B] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141210] transition-colors hover:bg-[#D4B77A] disabled:opacity-60"
        >
          <span>{status === "loading" ? "Saving..." : "Notify Me"}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <label className="flex items-start justify-center gap-2.5 text-left text-[11px] leading-snug text-[#B9AB96] cursor-pointer max-w-md mx-auto">
        <input
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#B9975B] cursor-pointer"
        />
        <span>
          I agree to store my email locally for seasonal desert tour updates per the{" "}
          <Link href="/privacy-policy" className="underline text-[#D4B77A] hover:text-white">
            Privacy Policy
          </Link>{" "}
          (no real emails are sent in demo mode).
        </span>
      </label>

      {status === "success" ? (
        <p className="flex items-center justify-center gap-1.5 text-xs text-[#9CC5B2]">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>{feedback}</span>
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-center text-xs text-[#E4A592]">{feedback}</p>
      ) : null}
    </form>
  );
}
