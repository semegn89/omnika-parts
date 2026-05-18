import Link from "next/link";
import { CorporateDisclosure } from "@/components/layout/CorporateDisclosure";
import { Container } from "@/components/ui/Container";
import { COMPANY_OPERATING_NAME, REGISTERED_COMPANY } from "@/lib/company";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/quote", label: "Request a Quote" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-zinc-800/80 bg-zinc-950/90">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr,1fr]">
        <div className="space-y-4">
          <p className="text-sm font-semibold tracking-[0.2em] text-zinc-100">
            OMNIKA PARTS
          </p>
          <p className="max-w-md text-sm leading-relaxed text-zinc-500">
            Quote-based automotive parts sourcing for professional buyers across
            the European Union and Canada. OEM and aftermarket — no public
            catalog.
          </p>
          <div className="text-xs text-zinc-600">
            © {new Date().getFullYear()} {COMPANY_OPERATING_NAME} ·{" "}
            {REGISTERED_COMPANY.legalName}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Navigate
            </p>
            <ul className="space-y-2 text-sm text-zinc-400">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition hover:text-sky-300 hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.35)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Contact
            </p>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a
                  href="mailto:omnikasrl@gmail.com"
                  className="transition hover:text-sky-300"
                >
                  omnikasrl@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+48734974953" className="transition hover:text-sky-300">
                  +48 734 974 953
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/48734974953"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-sky-300"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800/80 pt-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Corporate information
          </p>
          <CorporateDisclosure className="max-w-xl" />
        </div>
      </Container>
    </footer>
  );
}
