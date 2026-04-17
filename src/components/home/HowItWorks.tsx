"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Submit your request",
    body: "Share part numbers, VIN, photos, or a bill of materials. Attach files if it helps our sourcing desk.",
  },
  {
    title: "We source & price",
    body: "Our team validates fitment, checks OEM and quality aftermarket routes, and returns a firm quote.",
  },
  {
    title: "Fulfillment & delivery",
    body: "Approved orders move to consolidated shipment or express lane — tracked, insured, and documented.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-b border-zinc-800/60 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="How it works"
          subtitle="A straight path from inquiry to delivery — built for workshops, fleets, and trading partners."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-xl border border-zinc-800/80 bg-gradient-to-b from-zinc-900/50 to-zinc-950/90 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset]"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-sky-500/25 bg-zinc-950/80 text-sm font-semibold text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.12)] transition group-hover:border-sky-400/45 group-hover:shadow-[0_0_28px_rgba(56,189,248,0.22)]">
                {i + 1}
              </div>
              <h3 className="text-lg font-semibold text-zinc-100">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">{step.body}</p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
