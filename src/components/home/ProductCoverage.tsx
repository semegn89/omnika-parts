"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categories = [
  "Powertrain & engine",
  "Transmission & driveline",
  "Braking & chassis",
  "Electrical & ADAS",
  "Thermal & HVAC",
  "Filtration & service items",
  "Collision & body",
  "Commercial & HD segments",
];

export function ProductCoverage() {
  return (
    <section className="border-b border-zinc-800/60 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Coverage"
          title="Product coverage"
          subtitle="We do not maintain a public catalog — these are representative sourcing lanes. Tell us what you need; we map supply."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: i * 0.04, duration: 0.45 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-lg border border-zinc-800/80 bg-zinc-900/30 px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-sky-500/30 hover:bg-zinc-900/50 hover:shadow-[0_0_24px_rgba(56,189,248,0.08)]"
            >
              {c}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
