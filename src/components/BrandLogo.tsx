import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  tone = "dark",
  showTagline = false,
  className,
}: {
  tone?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}) {
  const textColor = tone === "light" ? "text-[#FAF7F2]" : "text-[#141210]";
  const subColor = tone === "light" ? "text-[#C6BBAA]" : "text-[#5C544B]";
  const goldColor = tone === "light" ? "#D4B77A" : "#8F703B";

  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-3 group focus:outline-none", className)}
      aria-label="SAMPLE DESERT Home"
    >
      <span className="relative flex h-8 w-8 items-center justify-center shrink-0">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-8 w-8 transition-transform duration-700 ease-out group-hover:rotate-12"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="14.5" stroke={goldColor} strokeWidth="1" />
          <path
            d="M16 5.5L18.2 13.8L26.5 16L18.2 18.2L16 26.5L13.8 18.2L5.5 16L13.8 13.8L16 5.5Z"
            stroke={tone === "light" ? "#FAF7F2" : "#141210"}
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="1.6" fill={goldColor} />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[13px] sm:text-[15px] font-semibold tracking-[0.2em] sm:tracking-[0.26em] uppercase whitespace-nowrap",
            textColor
          )}
        >
          SAMPLE <span className="font-normal">DESERT</span>
        </span>
        {showTagline ? (
          <span className={cn("mt-1.5 text-[10px] tracking-[0.18em] uppercase", subColor)}>
            Golden Dunes. Timeless Journeys.
          </span>
        ) : null}
      </span>
    </Link>
  );
}
