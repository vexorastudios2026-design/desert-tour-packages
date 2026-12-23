import { PackagesBrowser } from "@/components/PackagesBrowser";
import { listDestinations, listPackages } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Desert Tour Packages",
  description:
    "Browse exclusive desert safari packages, camping stays, evening and morning tours, private desert dinners, premium adventures, and family packages.",
};

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{
    region?: string;
    destination?: string;
    category?: string;
    search?: string;
  }>;
}) {
  const sp = await searchParams;
  const packages = listPackages();
  const destinations = listDestinations();

  return (
    <div className="bg-[#FAF7F2] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F703B]">
            Desert Collection • Sample Data
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-medium text-[#141210] leading-[1.06]">
            Desert Tour Packages
          </h1>
          <p className="mt-4 text-base text-[#5C544B] leading-relaxed">
            Filter across all seven desert tour categories and switch between ₹ INR and د.إ
            AED anytime in the header to update displayed placeholder estimates.
          </p>
        </header>

        <PackagesBrowser
          key={`${sp.region || "ALL"}|${sp.destination || "all"}|${sp.category || "all"}|${sp.search || ""}`}
          packages={packages}
          destinations={destinations}
          initialRegion={sp.region}
          initialDestination={sp.destination}
          initialCategory={sp.category}
          initialSearch={sp.search}
        />
      </div>
    </div>
  );
}
