import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * Newsletter email capture.
 *
 * POST { email, source?, website? } — `website` is a honeypot: real visitors
 * never fill it (it is visually hidden in the form), bots do. Upsert by the
 * unique email so repeat signups refresh the source tag instead of
 * duplicating; a resubscribe returns success with alreadySubscribed so the
 * UI can show the right copy. robots.ts already disallows /api/, so this
 * endpoint stays out of search indexes.
 *
 * Deliberately NOT exported via GET: the subscriber list is the site's most
 * sensitive dataset and stays in the database only.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_SOURCE_LENGTH = 64;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const { email, source, website } = (body ?? {}) as {
    email?: unknown;
    source?: unknown;
    website?: unknown;
  };

  // Honeypot tripped → pretend success so bots do not learn anything.
  if (typeof website === "string" && website.trim().length > 0) {
    return NextResponse.json({ ok: true, alreadySubscribed: false });
  }

  if (typeof email !== "string") {
    return NextResponse.json(
      { ok: false, error: "Please enter an email address." },
      { status: 400 }
    );
  }

  const normalized = email.trim().toLowerCase();
  if (!EMAIL_RE.test(normalized) || normalized.length > MAX_EMAIL_LENGTH) {
    return NextResponse.json(
      { ok: false, error: "That email address does not look right — check it and try again." },
      { status: 400 }
    );
  }

  const sourceTag =
    typeof source === "string" && source.trim().length > 0
      ? source.trim().slice(0, MAX_SOURCE_LENGTH)
      : "site";

  try {
    const existing = await db.newsletterSignup.findUnique({
      where: { email: normalized },
      select: { id: true },
    });

    if (existing) {
      // Known address: refresh the source tag (most recent conversion wins).
      await db.newsletterSignup.update({
        where: { email: normalized },
        data: { source: sourceTag },
      });
      return NextResponse.json({ ok: true, alreadySubscribed: true });
    }

    await db.newsletterSignup.create({
      data: { email: normalized, source: sourceTag },
    });
    return NextResponse.json({ ok: true, alreadySubscribed: false });
  } catch (error) {
    console.error("[api/newsletter] signup failed", error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong on our side — please try again in a moment." },
      { status: 500 }
    );
  }
}
