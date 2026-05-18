import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { COMPANY_OPERATING_NAME, REGISTERED_COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for OMNIKA PARTS.",
};

export default function PrivacyPage() {
  return (
    <div className="border-b border-zinc-800/60 py-16 sm:py-20">
      <Container className="max-w-3xl space-y-8 text-sm leading-relaxed text-zinc-400">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-50">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-zinc-600">Last updated: April 17, 2026</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">1. Who we are</h2>
          <p>
            {REGISTERED_COMPANY.legalName} (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), operating
            the {COMPANY_OPERATING_NAME} brand, operates this website to present
            automotive parts sourcing services for visitors in the European
            Economic Area, Switzerland, the United Kingdom, and Canada. Our
            registered office is at {REGISTERED_COMPANY.addressLine1},{" "}
            {REGISTERED_COMPANY.addressLine2}. This policy explains how we handle
            personal data when you browse the site or submit forms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">2. Data we collect</h2>
          <p>We may process the following categories of data:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="text-zinc-300">Identity &amp; contact data</span> —
              name, company, email address, phone number, country, and message
              content you provide through quote or contact forms.
            </li>
            <li>
              <span className="text-zinc-300">Technical data</span> — IP address,
              browser type, device identifiers, and approximate location derived
              from network information, collected via server logs or analytics
              tools if enabled.
            </li>
            <li>
              <span className="text-zinc-300">Attachments</span> — files you upload
              to support a quote request (for example PDFs or images).
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">3. Purposes &amp; lawful bases</h2>
          <p>
            Under the GDPR (where applicable), we rely on{" "}
            <span className="text-zinc-300">contractual necessity</span> to respond
            to quote requests,{" "}
            <span className="text-zinc-300">legitimate interests</span> to secure
            our website and measure basic performance, and{" "}
            <span className="text-zinc-300">consent</span> where required for
            non-essential cookies or marketing communications.
          </p>
          <p>
            For Canadian visitors, we collect, use, and disclose personal
            information in accordance with applicable provincial private-sector
            privacy laws, and only for purposes a reasonable person would consider
            appropriate in the circumstances.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">4. Retention</h2>
          <p>
            Form submissions and related correspondence are retained for as long
            as needed to fulfill your request, manage any subsequent contractual
            relationship, and meet legal, tax, or accounting obligations.
            Technical logs are kept on a rolling basis consistent with security
            requirements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">5. Sharing</h2>
          <p>
            We use infrastructure and communications providers (for example
            hosting, email delivery, or customer messaging tools) who process data
            on our instructions. We do not sell personal data.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">6. International transfers</h2>
          <p>
            If data is transferred outside your jurisdiction, we implement
            appropriate safeguards such as standard contractual clauses or other
            mechanisms recognized by applicable law.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">7. Your rights</h2>
          <p>
            Depending on your location, you may have rights to access,
            rectification, erasure, restriction, portability, and objection. You
            may also lodge a complaint with your supervisory authority. Contact us
            at{" "}
            <a
              href="mailto:omnikasrl@gmail.com"
              className="text-sky-400 hover:underline"
            >
              omnikasrl@gmail.com
            </a>{" "}
            to exercise your rights.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">8. Security</h2>
          <p>
            We apply administrative, technical, and organizational measures
            designed to protect personal data against unauthorized access, loss,
            or alteration. No method of transmission over the Internet is completely
            secure.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">9. Updates</h2>
          <p>
            We may update this policy from time to time. Material changes will be
            highlighted on this page with a revised &quot;Last updated&quot; date.
          </p>
        </section>
      </Container>
    </div>
  );
}
