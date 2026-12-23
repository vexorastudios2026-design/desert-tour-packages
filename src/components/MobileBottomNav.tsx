"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Compass, Home, Mail, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/experiences", label: "Experiences", icon: Sun },
  { href: "/packages", label: "Packages", icon: Compass },
  { href: "/checkout", label: "Book", icon: CalendarCheck },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/checkout") ||
    (pathname.startsWith("/packages/") && pathname.length > "/packages/".length)
  ) {
    return null;
  }

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="no-print md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#E2D9C9] bg-[#FAF7F2]/96 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5 h-16">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                className={cn(
                  "flex flex-1 flex-col items-center justify-center gap-1 text-[10px] font-medium tracking-[0.04em] transition-colors",
                  active ? "text-[#8F703B] font-semibold" : "text-[#5C544B]"
                )}
              >
                <Icon className={cn("h-4.5 w-4.5", active && "stroke-[2.2]")} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
