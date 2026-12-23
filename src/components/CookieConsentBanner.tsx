"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie, Settings2, X } from "lucide-react";

const CONSENT_STORAGE_KEY = "sd_cookie_consent_v1";

interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getConsentMissingSnapshot(): boolean {
  try {
    return !window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return true;
  }
}

export function CookieConsentBanner() {
  const needsConsent = useSyncExternalStore(
    subscribeConsent,
    getConsentMissingSnapshot,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  const savePreferences = (nextAnalytics: boolean, nextMarketing: boolean) => {
    const payload: ConsentPreferences = {
      necessary: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
      document.cookie = `sd_consent_necessary=1; path=/; max-age=15552000; SameSite=Lax`;
    } catch {
      // ignore storage errors
    }
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setShowPreferences(false);
    setDismissed(true);
  };

  if (!needsConsent || dismissed) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and privacy preferences"
      className="no-print fixed inset-x-0 bottom-16 md:bottom-4 z-50 px-3 sm:px-6 pointer-events-none"
    >
      <div className="mx-auto max-w-4xl rounded-xl border border-[#E2D9C9] bg-[#FAF7F2]/98 backdrop-blur-md p-4 sm:p-5 shadow-[0_24px_60px_-24px_rgba(20,18,16,0.38)] pointer-events-auto">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2ECE2] text-[#8F703B] mt-0.5">
              <Cookie className="h-4.5 w-4.5" />
            </span>
            <div className="space-y-1">
              <h2 className="text-sm font-semibold text-[#141210]">
                Cookie &amp; Privacy Preferences
              </h2>
              <p className="text-xs leading-relaxed text-[#5C544B] max-w-2xl">
                We use strictly necessary cookies solely for your display currency preference (
                <code>INR</code>/<code>AED</code>) and secure session tokens. Optional
                analytics and marketing trackers are <strong>disabled by default</strong> and
                no non-essential scripts are loaded without your consent. Read our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-[#141210] underline underline-offset-2 hover:text-[#8F703B]"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => savePreferences(false, false)}
            aria-label="Close and keep essential cookies only"
            className="hidden md:inline-flex cursor-pointer rounded-full p-1.5 text-[#7A7064] hover:bg-[#F2ECE2] hover:text-[#141210]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {showPreferences ? (
          <div className="mt-4 pt-4 border-t border-[#E6DFD1] space-y-3">
            <label className="flex items-start justify-between gap-3 rounded-xl border border-[#E6DFD1] bg-white p-3">
              <div>
                <div className="text-xs font-semibold text-[#141210]">
                  Strictly Necessary Cookies (Always Active)
                </div>
                <p className="text-[11px] text-[#5C544B]">
                  Required for currency switching (<code>sd_currency</code>), booking receipt
                  verification, and protected admin login sessions.
                </p>
              </div>
              <input type="checkbox" checked disabled className="mt-1 h-4 w-4 accent-[#141210]" />
            </label>

            <label className="flex items-start justify-between gap-3 rounded-xl border border-[#E6DFD1] bg-white p-3 cursor-pointer">
              <div>
                <div className="text-xs font-semibold text-[#141210]">
                  Optional Analytics Cookies (None Active in Demo)
                </div>
                <p className="text-[11px] text-[#5C544B]">
                  Reserved for future aggregated traffic measurement. No analytics scripts are
                  installed in this build.
                </p>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#8F703B] cursor-pointer"
              />
            </label>

            <label className="flex items-start justify-between gap-3 rounded-xl border border-[#E6DFD1] bg-white p-3 cursor-pointer">
              <div>
                <div className="text-xs font-semibold text-[#141210]">
                  Optional Marketing Cookies (None Active in Demo)
                </div>
                <p className="text-[11px] text-[#5C544B]">
                  Reserved for future campaign pixels if ever enabled with consent. Zero ad
                  trackers are installed in this build.
                </p>
              </div>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#8F703B] cursor-pointer"
              />
            </label>
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setShowPreferences((prev) => !prev)}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#E2D9C9] bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#141210] hover:bg-[#F2ECE2] transition-colors"
          >
            <Settings2 className="h-3.5 w-3.5" />
            <span>{showPreferences ? "Hide Options" : "Manage"}</span>
          </button>

          {showPreferences ? (
            <button
              type="button"
              onClick={() => savePreferences(analytics, marketing)}
              className="cursor-pointer rounded-full bg-[#141210] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FAF7F2] hover:bg-[#2A251F] transition-colors"
            >
              Save Selection
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => savePreferences(false, false)}
                className="cursor-pointer rounded-full border border-[#141210] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#141210] hover:bg-[#F2ECE2] transition-colors"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => savePreferences(true, true)}
                className="cursor-pointer rounded-full bg-[#141210] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FAF7F2] hover:bg-[#8F703B] transition-colors"
              >
                Accept All
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
