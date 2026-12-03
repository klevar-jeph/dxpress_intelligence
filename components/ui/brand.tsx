import Link from "next/link";
import { cn } from "@/lib/utils";

export function Brand({
  inverse = true,
  onClick,
  className,
}: {
  inverse?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex items-center gap-3 rounded-sm", className)}
    >
      <span className="sr-only">Home</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="size-9 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
      >
        <rect width="40" height="40" rx="10" fill="#0D9488" />
        <path d="M11 26V19M20 26V11M29 26V15" stroke="#071827" strokeWidth="3" strokeLinecap="round" />
        <path d="M10 29H30" stroke="#071827" strokeWidth="2" strokeLinecap="round" opacity=".55" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[1.05rem] font-extrabold tracking-[0.13em]",
            inverse ? "text-white" : "text-navy",
          )}
        >
          DXPRESS
        </span>
        <span
          className={cn(
            "mt-1.5 text-[0.57rem] font-semibold tracking-[0.31em]",
            inverse ? "text-mint" : "text-teal-dark",
          )}
        >
          INTELLIGENCE
        </span>
      </span>
    </Link>
  );
}
