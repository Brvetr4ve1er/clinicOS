"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/lib/hooks/useReveal";

/**
 * Drop-in wrapper that fades + lifts children on intersection.
 * Pairs with the [data-reveal] / [data-reveal-stagger] styles in globals.css.
 *
 *   <Reveal>           …single block fade-up
 *   <Reveal stagger>   …direct children fade-up with staggered delays
 */
export function Reveal({
  children,
  className,
  stagger = false,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: boolean;
  as?: keyof JSX.IntrinsicElements;
}) {
  const ref = useReveal<HTMLElement>();
  const dataAttr = stagger ? { "data-reveal-stagger": "" } : { "data-reveal": "" };

  return React.createElement(
    Tag,
    { ref, className: cn(className), ...dataAttr },
    children
  );
}
