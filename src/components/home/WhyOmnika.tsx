"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const points = [
  {
    title: "Verified supply paths",
    text: "OEM channels, tier-1 aftermarket, and audited alternates — matched to your compliance needs.",
  },
  {
    title: "Speed without noise",
    text: "Tight SLAs on quotes and order confirmation, with proactive backorder management.",
  },
  {
    title: "Documentation-first",
    text: "Commercial invoices, origin statements, and serial traceability where required.",
  },
  {
    title: "EU & Canada footprint",
    text: "Structured for intra-EU trade and Canadian import pathways — one counterparty, multiple destinations.",
  },
];

export function WhyOmnika() {
  return (
    <section className="border-b border-zinc-800/60 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why us"
          title="Why OMNIKA PARTS"
          subtitle="Premium B2B execution — minimal interface, maximum clarity on price, timing, and authenticity."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="rounded-xl border border-zinc-800/70 bg-zinc-950/40 p-6 transition hover:border-sky-500/25 hover:shadow-[0_0_30px_rgba(56,189,248,0.06)]"
            >
              <h3 className="text-base font-semibold text-zinc-100">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
