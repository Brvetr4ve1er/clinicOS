import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Shimmer text — gradient sweeps left-to-right on accent words.
 * Brand-locked colors (muted → primary → accent → muted).
 *
 * Usage:
 *   <h2>Une médecine <ShimmerText>humaine</ShimmerText></h2>
 */
export function ShimmerText({
  children,
  className,
  as: Tag = "span",
}: {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}) {
  return (
    <Tag className={cn("text-shimmer font-medium", className)}>{children}</Tag>
  );
}
