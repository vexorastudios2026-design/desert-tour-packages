import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { newsletterSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const parsed = newsletterSchema.safeParse(await req.json());
    if (!parsed.success) {
      const firstError =
        parsed.error.flatten().fieldErrors.consentAccepted?.[0] ||
        parsed.error.flatten().fieldErrors.email?.[0] ||
        "Please enter a valid email address and confirm privacy consent.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const db = getDb();
    db.prepare("INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)").run(
      parsed.data.email.toLowerCase()
    );

    return NextResponse.json({
      subscribed: true,
      message: "Subscribed in demo preview (local DB only — no real marketing emails are sent).",
    });
  } catch (err) {
    console.error("POST /api/newsletter error:", err);
    return NextResponse.json({ error: "Subscription failed." }, { status: 500 });
  }
}
