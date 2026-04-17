"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Parts sourcing",
    body: "OEM references, VIN-led lookups, supersessions, and audited aftermarket alternatives — consolidated into one quote.",
  },
  {
    title: "Bulk supply",
    body: "Scheduled releases for high-turn SKUs, MOQ alignment with factories, and staged deliveries to your DC or stores.",
  },
  {
    title: "Express delivery",
    body: "Air and premium courier lanes when downtime is costly — with proactive tracking and exception handling.",
  },
  {
    title: "Custom orders",
    body: "Non-catalog builds, kits, and project-based procurement with technical clarifications captured upfront.",
  },
];

export function ServiceCards() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {services.map((s, i) => (
        <motion.article
          key={s.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ delay: i * 0.06, duration: 0.45 }}
          className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6 transition hover:border-sky-500/25 hover:shadow-[0_0_28px_rgba(56,189,248,0.08)]"
        >
          <h2 className="text-lg font-semibold text-zinc-100">{s.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">{s.body}</p>
        </motion.article>
      ))}
    </div>
  );
}
