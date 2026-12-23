"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShieldCheck, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useCurrency } from "./CurrencyProvider";
import type { CurrencyCode } from "@/lib/types";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/experiences", label: "Experiences" },
  { href: "/packages", label: "Packages" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdminRoute) return null;

  // Transparent floating over the full-screen desert hero on desktop/mobile top;
  // gracefully transitions to solid frosted cream on scroll or inner pages.
  const transparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={cn(
        "z-40 w-full transition-all duration-500 ease-out",
        isHome
          ? scrolled || mobileOpen
            ? "fixed top-0 inset-x-0"
            : "absolute top-[46px] sm:top-[31px] inset-x-0"
          : "sticky top-0",
        transparent
          ? "bg-transparent border-b border-white/15"
          : "bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E2D9C9]"
      )}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-3.5 sm:px-6 lg:px-8 gap-2 sm:gap-4">
        <BrandLogo tone={transparent ? "light" : "dark"} className="min-w-0" />

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isHash = item.href.includes("#");
            const active =
              !isHash &&
              (pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href)));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[11px] font-medium tracking-[0.18em] uppercase transition-colors relative py-1 whitespace-nowrap",
                  transparent
                    ? active
                      ? "text-[#FAF7F2]"
                      : "text-[#E5DCCD] hover:text-white"
                    : active
                    ? "text-[#141210]"
                    : "text-[#5C544B] hover:text-[#141210]"
                )}
              >
                {item.label}
                {active ? (
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px",
                      transparent ? "bg-[#D4B77A]" : "bg-[#B9975B]"
                    )}
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Currency Selector */}
          <div
            className={cn(
              "inline-flex items-center rounded-full border p-0.5 transition-colors",
              transparent
                ? "border-white/25 bg-[#141210]/45 backdrop-blur-xs"
                : "border-[#E2D9C9] bg-[#F2ECE2]"
            )}
            role="group"
            aria-label="Select display currency"
          >
            {(["INR", "AED"] as CurrencyCode[]).map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.04em] transition-all tabular-nums whitespace-nowrap",
                    transparent
                      ? active
                        ? "bg-[#D4B77A] text-[#141210]"
                        : "text-[#E5DCCD] hover:text-white"
                      : active
                      ? "bg-[#141210] text-[#FAF7F2]"
                      : "text-[#5C544B] hover:text-[#141210]"
                  )}
                  aria-pressed={active}
                >
                  {code === "INR" ? (
                    "₹ INR"
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <span>AED</span>
                      <bdi dir="rtl" className="text-[10px] opacity-90">
                        د.إ
                      </bdi>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <Link
            href="/admin"
            className={cn(
              "hidden xl:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] uppercase transition-colors",
              transparent
                ? "border-white/25 text-[#E5DCCD] hover:border-[#D4B77A] hover:text-white"
                : "border-[#E2D9C9] text-[#5C544B] hover:border-[#141210] hover:text-[#141210]"
            )}
            title="Admin Operations Console"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Admin</span>
          </Link>

          <Link
            href="/checkout"
            className={cn(
              "hidden md:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors whitespace-nowrap",
              transparent
                ? "bg-[#D4B77A] text-[#141210] hover:bg-[#FAF7F2]"
                : "bg-[#141210] text-[#FAF7F2] hover:bg-[#8F703B]"
            )}
          >
            Book Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={cn(
              "inline-flex lg:hidden items-center justify-center rounded-full border p-2 transition-colors",
              transparent
                ? "border-white/30 bg-[#141210]/40 text-[#FAF7F2]"
                : "border-[#E2D9C9] text-[#141210] hover:bg-[#F2ECE2]"
            )}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen ? (
        <div className="lg:hidden border-t border-[#E2D9C9] bg-[#FAF7F2] px-4 pt-3 pb-6 shadow-xl">
          <nav className="flex flex-col divide-y divide-[#E5DCCD]" aria-label="Mobile navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#141210]"
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#141210]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#5C544B] flex items-center gap-2"
            >
              <ShieldCheck className="h-4 w-4 text-[#8F703B]" />
              Admin Console
            </Link>
          </nav>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <Link
              href="/packages"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-full border border-[#141210] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141210]"
            >
              Packages
            </Link>
            <Link
              href="/checkout"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-full bg-[#141210] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]"
            >
              Book Now
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
