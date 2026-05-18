import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact OMNIKA PARTS — sales, sourcing, and partnership inquiries.",
};

export default function ContactPage() {
  return (
    <div className="border-b border-zinc-800/60 py-16 sm:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr,1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400/90">
              Contact
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-50">
              Get in touch
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              For urgent stock checks, attach your list to the quote form for the
              fastest routing. For general inquiries, use the form or reach us
              directly.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-zinc-300">
              <li>
                <span className="block text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Email
                </span>
                <a
                  href="mailto:omnikasrl@gmail.com"
                  className="mt-1 inline-block transition hover:text-sky-300 hover:drop-shadow-[0_0_10px_rgba(56,189,248,0.35)]"
                >
                  omnikasrl@gmail.com
                </a>
              </li>
              <li>
                <span className="block text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Phone
                </span>
                <a
                  href="tel:+48734974953"
                  className="mt-1 inline-block transition hover:text-sky-300"
                >
                  +48 734 974 953
                </a>
              </li>
              <li>
                <span className="block text-xs font-medium uppercase tracking-wider text-zinc-500">
                  WhatsApp
                </span>
                <a
                  href="https://wa.me/48734974953"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block transition hover:text-sky-300"
                >
                  Message on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <ContactForm />
        </div>
      </Container>
    </div>
  );
}
