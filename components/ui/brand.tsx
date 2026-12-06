import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Brand({
  onClick,
  className,
}: {
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "group inline-flex items-center rounded-md transition-transform duration-300",
        className,
      )}
    >
      <Image
        src="/dxpress-logo.jpg"
        alt="DXPRESS Intelligence"
        width={960}
        height={320}
        priority
        className="h-8 w-auto rounded-md bg-white object-contain group-hover:-translate-y-0.5 sm:h-9"
      />
    </Link>
  );
}
