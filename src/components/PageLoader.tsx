"use client";

import React, { useEffect, useState } from "react";

const LOADER_KEY = "sd_intro_seen";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(LOADER_KEY) === "1";
    } catch {
      seen = false;
    }

    const fadeDelay = seen ? 140 : 480;
    const hideDelay = fadeDelay + 340;

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
      try {
        window.sessionStorage.setItem(LOADER_KEY, "1");
      } catch {
        // ignore storage errors
      }
    }, fadeDelay);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, hideDelay);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading SAMPLE DESERT"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#141210] text-[#FAF7F2] transition-opacity duration-400 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border border-[#302A23]" />
          <div className="absolute inset-0 rounded-full border border-transparent border-t-[#D4B77A] animate-spin" />
        </div>
        <div className="text-center">
          <div className="text-xs font-semibold tracking-[0.28em] uppercase text-[#FAF7F2]">
            SAMPLE DESERT
          </div>
          <div className="mt-1.5 text-[11px] text-[#D4B77A]">
            Golden Dunes. Timeless Journeys.
          </div>
        </div>
      </div>
    </div>
  );
}
