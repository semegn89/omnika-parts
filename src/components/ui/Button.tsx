import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400/80";

const variants = {
  primary:
    "border border-sky-500/30 bg-gradient-to-b from-zinc-600/40 to-zinc-900/90 text-zinc-50 shadow-[0_0_24px_rgba(56,189,248,0.12)] hover:border-sky-400/50 hover:shadow-[0_0_36px_rgba(56,189,248,0.22)] active:scale-[0.99]",
  secondary:
    "border border-zinc-600/60 bg-zinc-950/40 text-zinc-200 hover:border-zinc-500 hover:bg-zinc-900/60 hover:shadow-[0_0_20px_rgba(148,163,184,0.12)] active:scale-[0.99]",
  ghost:
    "border border-transparent text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900/40 hover:text-white",
} as const;

type Variant = keyof typeof variants;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}

type NativeButtonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
} & ComponentProps<"button">;

export function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...rest
}: NativeButtonProps) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
