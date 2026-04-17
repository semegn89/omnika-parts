"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/quote", label: "Request a Quote" },
  { href: "/contact", label: "Contact" },
];

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={`relative rounded-md px-2 py-1 text-sm font-medium transition-colors ${
        active
          ? "text-sky-300"
          : "text-zinc-400 hover:text-zinc-100"
      }`}
    >
      {label}
      {active ? (
        <span className="absolute inset-x-1 -bottom-1 h-px bg-gradient-to-r from-transparent via-sky-400/80 to-transparent shadow-[0_0_12px_rgba(56,189,248,0.6)]" />
      ) : null}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/75 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[4.25rem]">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-700/80 bg-gradient-to-br from-zinc-800 to-zinc-950 text-xs font-bold tracking-tight text-sky-300 shadow-[0_0_18px_rgba(56,189,248,0.15)] transition group-hover:border-sky-500/40 group-hover:shadow-[0_0_26px_rgba(56,189,248,0.28)]">
            OP
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-[0.18em] text-zinc-100">
              OMNIKA
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-500">
              Parts
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink href="/quote" variant="primary" className="!py-2 !text-xs">
            Request a Quote
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900/60 text-zinc-200 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle menu</span>
          <span className="flex flex-col gap-1.5">
            <span
              className={`block h-0.5 w-5 origin-center rounded bg-zinc-200 transition ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 rounded bg-zinc-200 transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 origin-center rounded bg-zinc-200 transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-zinc-800 bg-zinc-950/95 md:hidden"
          >
            <Container className="flex flex-col gap-3 py-4">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-2 py-2 text-sm text-zinc-200 hover:bg-zinc-900"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <ButtonLink
                href="/quote"
                variant="primary"
                className="w-full justify-center"
                onClick={() => setOpen(false)}
              >
                Request a Quote
              </ButtonLink>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
