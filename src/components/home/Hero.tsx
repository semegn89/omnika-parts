"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden border-b border-zinc-800/80"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.14),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(148,163,184,0.08),_transparent_50%)]" />
        <div className="hero-grid absolute inset-0 opacity-[0.35]" />
        <motion.div
          style={{ y }}
          className="absolute -left-1/4 top-0 h-[120%] w-[150%] bg-[conic-gradient(from_200deg_at_50%_50%,rgba(56,189,248,0.08),transparent_40%,rgba(148,163,184,0.06),transparent_70%)] blur-3xl"
          aria-hidden
        />
        <div className="metallic-sheen absolute inset-0 mix-blend-screen" aria-hidden />
      </div>

      <Container className="relative flex min-h-[min(88vh,720px)] flex-col justify-center py-20 sm:py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-400/90">
            B2B sourcing · EU &amp; Canada
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
            Automotive Parts Supply Across Europe &amp; Canada
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-zinc-400">
            OEM &amp; aftermarket parts. Fast sourcing. Direct quotes.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <ButtonLink href="/quote" variant="primary" className="sm:min-w-[180px]">
              Request a Quote
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" className="sm:min-w-[160px]">
              Contact Us
            </ButtonLink>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mt-14 grid max-w-lg gap-4 text-sm text-zinc-500 sm:grid-cols-2"
        >
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/40 p-4 backdrop-blur-sm">
            <p className="font-medium text-zinc-300">No public catalog</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Every line is quoted to your VIN, reference, or fleet specification.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/40 p-4 backdrop-blur-sm">
            <p className="font-medium text-zinc-300">Cross-border logistics</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Structured supply into the EU single market and Canadian provinces.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
