import type { Metadata } from "next";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a quote for OEM and aftermarket automotive parts — EU and Canada.",
};

export default function QuotePage() {
  return (
    <div className="border-b border-zinc-800/60 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400/90">
            Quote desk
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-50">
            Request a quote
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Describe what you need — our team will confirm fitment, availability,
            and landed cost for your destination. Attach reference documents if
            helpful.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <QuoteForm />
        </div>
      </Container>
    </div>
  );
}
