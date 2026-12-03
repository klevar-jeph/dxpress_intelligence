import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-teal text-navy-deep hover:bg-mint shadow-[0_10px_30px_rgba(13,148,136,0.18)]",
  secondary: "border border-white/25 bg-white/[0.04] text-white hover:border-white/45 hover:bg-white/10",
  navy: "bg-navy text-white hover:bg-navy-deep shadow-[0_10px_25px_rgba(11,31,51,0.12)]",
  outline: "border border-navy/20 bg-transparent text-navy hover:border-teal hover:bg-teal/5",
  quiet: "bg-platinum text-navy hover:bg-slate-200",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
  external = false,
  arrow = true,
}: Readonly<{
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: "default" | "small";
  className?: string;
  external?: boolean;
  arrow?: boolean;
}>) {
  const classes = cn(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-center text-sm font-bold tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0",
    size === "small" && "min-h-10 rounded-md px-4 py-2 text-[0.82rem]",
    variants[variant],
    className,
  );
  const icon = external ? (
    <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  ) : arrow ? (
    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
  ) : null;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}
