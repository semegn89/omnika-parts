import type { Metadata } from "next";
import { ServiceCards } from "@/components/services/ServiceCards";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Parts sourcing, bulk supply, express delivery, and custom orders from OMNIKA PARTS.",
};

export default function ServicesPage() {
  return (
    <div className="border-b border-zinc-800/60 py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400/90">
            Capabilities
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-50">
            Services
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            End-to-end sourcing support for professional automotive supply — from
            first quote to proof-of-delivery.
          </p>
        </div>

        <ServiceCards />
      </Container>
    </div>
  );
}
