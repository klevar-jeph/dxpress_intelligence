import { cn } from "@/lib/utils";

const styles = {
  concept: "border-teal/20 bg-teal/[0.08] text-teal-dark",
  dark: "border-white/15 bg-white/[0.07] text-teal-100",
  neutral: "border-slate-200 bg-slate-100 text-slate-700",
  amber: "border-amber-200 bg-amber-50 text-amber-900",
  mint: "border-mint/20 bg-mint/10 text-mint",
} as const;

export function Badge({
  children,
  variant = "concept",
  className,
}: Readonly<{
  children: React.ReactNode;
  variant?: keyof typeof styles;
  className?: string;
}>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.67rem] font-bold tracking-[0.12em] uppercase",
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
