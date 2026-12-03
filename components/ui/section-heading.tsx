import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  titleLines,
  copy,
  align = "left",
  inverse = false,
  className,
}: Readonly<{
  eyebrow?: string;
  title: string;
  titleLines?: string[];
  copy?: string;
  align?: "left" | "center";
  inverse?: boolean;
  className?: string;
}>) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className={cn("eyebrow", inverse ? "text-mint" : "text-teal-dark")} data-motion="fade">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-5 font-heading text-[clamp(2.15rem,4.4vw,4rem)] leading-[1.06] font-semibold tracking-[-0.045em] text-balance",
          inverse ? "text-white" : "text-navy",
        )}
        data-motion-mask={titleLines ? "" : undefined}
        data-motion={titleLines ? undefined : "fade-up"}
      >
        {titleLines
          ? titleLines.map((line) => (
              <span className="mask-line" data-motion-mask-line key={line}>
                <span data-motion-mask-content>{line}</span>
              </span>
            ))
          : title}
      </h2>
      {copy ? (
        <p
          className={cn(
            "mt-6 max-w-2xl text-[1.05rem] leading-8",
            align === "center" && "mx-auto",
            inverse ? "text-slate-300" : "text-slate-body",
          )}
          data-motion="fade-up"
          data-motion-delay="0.14"
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}
