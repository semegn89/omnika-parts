import type { Metadata } from "next";
import { CorporateDisclosure } from "@/components/layout/CorporateDisclosure";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { COMPANY_OPERATING_NAME, REGISTERED_COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "About OMNIKA PARTS",
  description:
    "Learn about OMNIKA PARTS — automotive parts sourcing focused on the European Union and Canada.",
};

export default function AboutPage() {
  return (
    <div className="border-b border-zinc-800/60 py-16 sm:py-20">
      <Container className="max-w-3xl space-y-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400/90">
            Company
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-50">
            About OMNIKA PARTS
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            {COMPANY_OPERATING_NAME} is a sourcing desk for automotive components
            — built for buyers who value verified supply, clear documentation, and
            predictable lead times. We coordinate OEM and quality aftermarket
            channels across the European Union and Canada, without exposing a
            public catalog. Every line is confirmed against your specification
            before it is priced.
          </p>
        </Reveal>

        <Reveal delay={0.04}>
          <h2 className="text-xl font-semibold text-zinc-100">Corporate entity</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            This website and the {COMPANY_OPERATING_NAME} services are operated by{" "}
            <span className="text-zinc-300">{REGISTERED_COMPANY.legalName}</span>, a
            corporation incorporated under the laws of Canada, with its registered
            office at {REGISTERED_COMPANY.addressLine1}, {REGISTERED_COMPANY.addressLine2}.
          </p>
          <div className="mt-6 rounded-xl border border-zinc-800/80 bg-zinc-950/40 p-5">
            <CorporateDisclosure includeOperatingNote={false} />
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 className="text-xl font-semibold text-zinc-100">Markets</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Our operating model is tuned for intra-EU trade and Canadian import
            pathways: consolidated invoicing, export-friendly packing lists, and
            routing that respects origin and compliance declarations where they
            apply. Whether you are replenishing a workshop, feeding a distribution
            hub, or supporting a fleet maintenance program, we align supply to
            your destination rules.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-xl font-semibold text-zinc-100">B2B and retail</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            <strong className="font-medium text-zinc-300">B2B</strong> remains our
            core: garages, parts distributors, fleet operators, and trading
            companies receive dedicated handling, volume-aware pricing, and
            repeat-order profiling.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            <strong className="font-medium text-zinc-300">Retail (B2C)</strong>{" "}
            inquiries are welcome where the buyer can provide accurate vehicle
            identification and accepts quote-based sales. We do not operate a
            self-serve shopfront — the same validation and sourcing steps apply,
            which protects fitment and warranty positioning on both sides.
          </p>
        </Reveal>
      </Container>
    </div>
  );
}
