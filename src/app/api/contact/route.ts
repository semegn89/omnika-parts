import { NextResponse } from "next/server";
import { sendContactEmail, type ContactEmailPayload } from "@/lib/email";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  const { name, email, message } = body as Record<string, unknown>;
  const nameStr = typeof name === "string" ? name.trim() : "";
  const emailStr = typeof email === "string" ? email.trim() : "";
  const messageStr = typeof message === "string" ? message.trim() : "";

  if (!nameStr) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }
  if (!emailStr || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
    return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
  }
  if (!messageStr) {
    return NextResponse.json({ error: "Message is required." }, { status: 400 });
  }

  const payload: ContactEmailPayload = {
    name: nameStr,
    email: emailStr,
    message: messageStr,
  };

  console.log("[api/contact] submission", payload);

  const emailResult = await sendContactEmail(payload);
  if (process.env.NODE_ENV === "development") {
    console.log("[api/contact] email stub", emailResult);
  }

  return NextResponse.json({ ok: true, emailAttempt: emailResult });
}
