import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Eyebrow label — small caps, wide tracking, muted color.
 * Used above section headings ("POURQUOI ME FAIRE CONFIANCE").
 */
export function Eyebrow({
  children,
  className,
  align = "start",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "start" | "center";
}) {
  return (
    <p
      className={cn(
        "text-eyebrow inline-flex items-center gap-2",
        align === "center" && "justify-center",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="inline-block h-[1px] w-6 bg-current opacity-50"
      />
      {children}
    </p>
  );
}
