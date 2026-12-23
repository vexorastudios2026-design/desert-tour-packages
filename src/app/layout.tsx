import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Navbar } from "@/components/Navbar";
import { PageLoader } from "@/components/PageLoader";
import { CURRENCY_COOKIE_NAME, isValidCurrency } from "@/lib/currency";
import type { CurrencyCode } from "@/lib/types";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#141210",
};

export const metadata: Metadata = {
  title: {
    default: "SAMPLE DESERT — Golden Dunes. Timeless Journeys.",
    template: "%s | SAMPLE DESERT",
  },
  description:
    "Curated desert tour packages exclusively covering desert safaris, camping experiences, evening and morning dune tours, private desert dinners, premium adventures, and family packages with INR & AED currency support.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const cookieVal = cookieStore.get(CURRENCY_COOKIE_NAME)?.value;
  const initialCurrency: CurrencyCode = isValidCurrency(cookieVal) ? cookieVal : "AED";

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#1F1C18] font-sans">
        <PageLoader />
        <CurrencyProvider initialCurrency={initialCurrency}>
          <DemoBanner />
          <Navbar />
          <main className="flex-1 pb-20 md:pb-0">{children}</main>
          <Footer />
          <CookieConsentBanner />
          <MobileBottomNav />
        </CurrencyProvider>
      </body>
    </html>
  );
}
