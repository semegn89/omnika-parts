import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { COMPANY_OPERATING_NAME, REGISTERED_COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for OMNIKA PARTS.",
};

export default function TermsPage() {
  return (
    <div className="border-b border-zinc-800/60 py-16 sm:py-20">
      <Container className="max-w-3xl space-y-8 text-sm leading-relaxed text-zinc-400">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-50">
            Terms of Service
          </h1>
          <p className="mt-2 text-xs text-zinc-600">Last updated: April 17, 2026</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">1. Agreement</h2>
          <p>
            These Terms govern your use of the {COMPANY_OPERATING_NAME} website and any
            preliminary communications initiated through it. The contracting
            party for this site is {REGISTERED_COMPANY.legalName}, a Canadian
            corporation with its registered office at {REGISTERED_COMPANY.addressLine1},{" "}
            {REGISTERED_COMPANY.addressLine2}. Separate commercial terms apply to
            accepted purchase orders or supply agreements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">2. Quote-based sales</h2>
          <p>
            All product supply is subject to written quotation and acceptance.
            Nothing on this website constitutes an offer to sell. Specifications,
            pricing, lead times, and minimum quantities are confirmed per inquiry.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">3. Accuracy of information</h2>
          <p>
            You are responsible for the accuracy of vehicle data, part numbers,
            and quantities you provide. Fitment and regulatory compliance remain
            subject to verification by our desk and, where applicable, your
            technical sign-off.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">4. Intellectual property</h2>
          <p>
            Trademarks, logos, and content on this site are owned by{" "}
            {REGISTERED_COMPANY.legalName}, {COMPANY_OPERATING_NAME}, or their
            licensors. No rights are granted except the limited license to access
            the site for legitimate business inquiries.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">5. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, {REGISTERED_COMPANY.legalName}{" "}
            and {COMPANY_OPERATING_NAME} are not liable for indirect, incidental,
            special, consequential, or punitive damages arising from your use of
            the site or reliance on preliminary information. Nothing in these Terms
            limits liability that cannot be limited under mandatory consumer or
            commercial law.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">6. Governing law &amp; disputes</h2>
          <p>
            Unless mandatory rules provide otherwise, these Terms are governed by
            the laws designated in your supply agreement or, in the absence of
            such agreement, by the laws of the Province of Ontario and the federal
            laws of Canada applicable therein. Courts located in Ottawa, Ontario,
            shall have non-exclusive venue, subject to non-waivable rights you may
            have as a consumer.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-zinc-100">7. Contact</h2>
          <p>
            Questions about these Terms:{" "}
            <a
              href="mailto:omnikasrl@gmail.com"
              className="text-sky-400 hover:underline"
            >
              omnikasrl@gmail.com
            </a>
            .
          </p>
        </section>
      </Container>
    </div>
  );
}
