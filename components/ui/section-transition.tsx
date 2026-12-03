import { cn } from "@/lib/utils";

export function SectionTransition({ tone = "light" }: { tone?: "light" | "platinum" | "dark" }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative z-10 h-px overflow-hidden",
        tone === "light" && "bg-white",
        tone === "platinum" && "bg-platinum",
        tone === "dark" && "bg-navy",
      )}
    >
      <span className="block h-px w-full bg-gradient-to-r from-transparent via-teal/65 to-transparent" data-section-line />
    </div>
  );
}
