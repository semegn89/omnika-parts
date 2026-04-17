import { NextResponse } from "next/server";
import { REGION_COUNTRIES } from "@/lib/countries";
import { sendQuoteEmail, type QuoteEmailPayload } from "@/lib/email";

const allowedCountries = new Set<string>(
  REGION_COUNTRIES.map((c) => c.code),
);
const MAX_BYTES = 10 * 1024 * 1024;

function validate(data: {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  partDescription: string;
}) {
  const details: Record<string, string> = {};
  if (!data.fullName) details.fullName = "Full name is required.";
  if (!data.email) details.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    details.email = "Invalid email.";
  if (!data.phone) details.phone = "Phone is required.";
  if (!data.country) details.country = "Country is required.";
  else if (!allowedCountries.has(data.country))
    details.country = "Unsupported country.";
  if (!data.partDescription) details.partDescription = "Description is required.";
  return details;
}

export async function POST(req: Request) {
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const fullName = String(formData.get("fullName") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const country = String(formData.get("country") ?? "").trim();
  const partDescription = String(formData.get("partDescription") ?? "").trim();
  const quantity = String(formData.get("quantity") ?? "").trim();
  const file = formData.get("file");

  const details = validate({
    fullName,
    email,
    phone,
    country,
    partDescription,
  });
  if (Object.keys(details).length) {
    return NextResponse.json(
      { error: "Validation failed.", details },
      { status: 400 },
    );
  }

  let attachmentName: string | undefined;
  let attachmentSize: number | undefined;

  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Attachment exceeds 10 MB limit." },
        { status: 400 },
      );
    }
    attachmentName = file.name;
    attachmentSize = file.size;
  }

  const payload: QuoteEmailPayload = {
    fullName,
    company: company || undefined,
    email,
    phone,
    country,
    partDescription,
    quantity: quantity || undefined,
    attachmentName,
    attachmentSize,
  };

  // Server log — replace with persistence or ticketing integration.
  console.log("[api/quote] submission", {
    ...payload,
    attachmentBytes: attachmentSize,
  });

  const emailResult = await sendQuoteEmail(payload);
  if (process.env.NODE_ENV === "development") {
    console.log("[api/quote] email stub", emailResult);
  }

  return NextResponse.json({
    ok: true,
    emailAttempt: emailResult,
  });
}
