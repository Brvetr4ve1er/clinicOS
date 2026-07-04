import * as React from "react";
import { cn } from "@/lib/utils";

export interface PageHeaderProps {
  title: string;
  description?: string;
  /** Right-aligned actions (buttons, filters, etc.). */
  actions?: React.ReactNode;
  /** Optional eyebrow label rendered above the title. */
  eyebrow?: string;
  className?: string;
}

export function PageHeader({ title, description, actions, eyebrow, className }: PageHeaderProps) {
  return (
    <div
      className={cn(
        "sticky top-14 z-20 -mx-4 md:-mx-6 lg:-mx-8 border-b border-border/60 bg-background/85 px-4 md:px-6 lg:px-8 py-5 backdrop-blur-md",
        className
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {eyebrow ? (
            <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <span aria-hidden="true" className="inline-block h-px w-5 bg-current opacity-50" />
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-1 font-display text-2xl md:text-[28px] leading-tight tracking-tight font-medium text-foreground">
            {title}
          </h1>
          {description ? (
            <p className="mt-1.5 text-sm text-muted-foreground max-w-xl">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex items-center gap-2 flex-wrap">{actions}</div> : null}
      </div>
    </div>
  );
}
