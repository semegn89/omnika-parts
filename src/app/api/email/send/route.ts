import { NextResponse } from "next/server";

/**
 * Optional integration endpoint — wire to your ESP or SMTP layer.
 * Expects JSON: { to?: string, subject?: string, text?: string, html?: string }
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  console.log("[api/email/send] stub payload", body);

  return NextResponse.json({
    ok: true,
    stub: true,
    message:
      "Email transport not configured. Implement delivery in lib/email.ts or forward to your provider here.",
  });
}
