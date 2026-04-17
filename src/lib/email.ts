export type QuoteEmailPayload = {
  fullName: string;
  company?: string;
  email: string;
  phone: string;
  country: string;
  partDescription: string;
  quantity?: string;
  attachmentName?: string;
  attachmentSize?: number;
};

export type ContactEmailPayload = {
  name: string;
  email: string;
  message: string;
};

/**
 * Replace with Resend, SendGrid, nodemailer, etc.
 * Called from API routes after validation.
 */
export async function sendQuoteEmail(
  payload: QuoteEmailPayload,
): Promise<{ sent: boolean; error?: string }> {
  void payload;
  // Example: await resend.emails.send({ from, to, subject, html })
  return { sent: false, error: "Email transport not configured" };
}

export async function sendContactEmail(
  payload: ContactEmailPayload,
): Promise<{ sent: boolean; error?: string }> {
  void payload;
  return { sent: false, error: "Email transport not configured" };
}
