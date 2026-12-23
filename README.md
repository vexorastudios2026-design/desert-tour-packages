# SAMPLE DESERT — Desert Tour Packages Website

A completely separate, production-style **Desert Tour Packages** website built on the exact visual identity, typography, palette, animations, and booking architecture of the approved `sample-travel` reference project — focused **exclusively** on desert tours.

> **Pre-Launch Notice:** All brand names, legal entity details, addresses, Grievance Officer details, camp names, tour prices, exchange rate defaults, and policy documents use clearly labelled **placeholders / draft templates**. Customer reviews are intentionally left empty until genuine, verified guest feedback is supplied. Replace all placeholders and obtain legal review before going live.

---

## Exclusive Desert Scope (7 Categories, 9 Sample Packages)

1. **Desert Safari Packages**
2. **Desert Camping Experiences**
3. **Evening Desert Tours**
4. **Morning Desert Tours**
5. **Private Desert Experiences**
6. **Premium Desert Adventures**
7. **Family Desert Packages**

All unrelated destinations (mountains, beaches, cities, islands) from the reference sample have been completely removed. Only desert landscapes across **Arabian Desert (UAE — AED base)** and **Thar Desert, Jaisalmer (India — INR base)** are included.

---

## Pages & Features

- **Home (`/`)**: Full-screen desert sunset hero with Explore Packages + Book Now CTAs & search bar, Featured Desert Packages, Why Choose Us, 7 Desert Experiences, interactive Desert Gallery lightbox, honest Customer Reviews section (zero fake testimonials/ratings), FAQ accordion, and Final Booking CTA with consent-gated seasonal dispatch form.
- **Desert Experiences (`/experiences`)**: All 7 desert categories plus 4 desert regions.
- **Desert Regions (`/destinations`)**: Region browser filtered strictly to Arabian Desert (UAE) & Thar Desert (India).
- **Desert Tour Packages (`/packages`)**: Quick experience pills, search, region/category filters, and currency-aware sorting. Cards include image, title, short description, duration, starting price, INR/AED availability, **View Details**, and **Book Now**.
- **Package Details (`/packages/[slug]`)**: Image gallery, overview, camp/vehicle summary, full time-slot or day-by-day itinerary, inclusions, exclusions, Important Information, upfront pricing breakdown (with explicit tax confirmation note), and sticky booking widget.
- **5-Step Booking Checkout (`/checkout`)**: Package, date & guest counts, customer name, email, WhatsApp/mobile (with same-as-phone toggle), optional special requests, live authoritative pricing calculation, **unchecked DPDP consent checkbox** (validated client-side & server-side), and server-verified **DEMO PAYMENT MODE** (no card/CVV/OTP collected).
- **Booking Receipt (`/booking/[ref]`)**: Honest PENDING / FAILED / VERIFIED_DEMO status feedback, printable receipt, and retry flow.
- **About Us (`/about`)**, **Contact Us (`/contact`)** (with DPDP consent checkbox & Grievance Officer card).
- **Legal Draft Templates**: `/privacy-policy` (DPDP Act 2023), `/terms`, `/cancellation-policy`.
- **Cookie Consent Banner**: Strictly necessary vs optional analytics/marketing preferences (zero non-essential trackers loaded).
- **Admin Console (`/admin` & `/admin/login`)**: Protected bookings, packages, and enquiries management.

---

## Image Attributions

All images are stored locally under `public/images/` (no external hotlinks or visitor tracking beacons). See [`public/images/ATTRIBUTIONS.md`](./public/images/ATTRIBUTIONS.md) for full photographer credits and license notes (CC BY-SA 4.0, Unsplash License, and approved project asset).

---

## Local Setup & Run

Requires **Node.js 22 LTS+** (uses built-in `node:sqlite`).

```bash
npm ci
cp .env.example .env.local
npm run build
npm run start
```

Open `http://localhost:3000`.

---

## Pre-Launch Compliance Checklist (Replace Before Live)

- `[Legal Business Name]` & `[Registered Business Address]` in `src/lib/utils.ts`
- Real phone, email, WhatsApp number & Grievance Officer details in `src/lib/utils.ts`
- Real approved package prices, camp/vehicle details, pickup windows, and applicable GST/VAT rates
- Live currency exchange rate via `NEXT_PUBLIC_DEMO_AED_TO_INR_RATE` (currently carried at `23` from approved reference template)
- Genuine, verified customer reviews inside `SUPPLIED_REVIEWS` in `src/lib/seed-data.ts`
- Qualified legal review of Privacy Policy, Terms & Conditions, and Cancellation & Refund Policy under Indian law (DPDP Act 2023, IT Act 2000 / SPDI Rules, Consumer Protection Act 2019 & E-Commerce Rules 2020, CCPA Dark Patterns Guidelines 2023, ASCI, Copyright Act 1957) and UAE law where serving UAE guests
- Strong unique `DEMO_ADMIN_EMAIL`, `DEMO_ADMIN_PASSWORD`, and `SESSION_SECRET` (or production auth + Postgres/Supabase)
- Production image license/attribution retention or replacement with owned desert photography
