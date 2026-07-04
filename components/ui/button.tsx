import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Verdant button system — the "rule of one" lives here.
 *
 *   variant="accent"   — TERRACOTTA — reserved for booking CTAs ONLY.
 *                        Sticky reservation button, hero RDV button, form submit, etc.
 *   variant="primary"  — Evergreen primary — non-booking actions (Call, Services, etc.)
 *   variant="outline"  — Outlined evergreen — quiet secondary
 *   variant="ghost"    — Transparent — tertiary links
 *   variant="whatsapp" — DEPRECATED. Kept for back-compat — same chrome as `accent` now,
 *                        so old call sites still satisfy the rule-of-one without edits.
 *                        Prefer `accent` in new code.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill text-sm font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:translate-y-[1px]",
  {
    variants: {
      variant: {
        // 🟧 Booking — the only place terracotta appears
        accent:
          "bg-accent text-accent-foreground shadow-accent hover:bg-accent-deep hover:shadow-lg",
        // 🟢 Primary — evergreen
        primary:
          "bg-primary text-primary-foreground shadow-sm hover:bg-primary-deep hover:shadow-md",
        // back-compat: WhatsApp button used to be green — now routes through terracotta
        whatsapp:
          "bg-accent text-accent-foreground shadow-accent hover:bg-accent-deep hover:shadow-lg",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-primary-light",
        outline:
          "bg-transparent text-primary shadow-[inset_0_0_0_1.5px_hsl(var(--primary))] hover:bg-primary-light hover:shadow-[inset_0_0_0_1.5px_hsl(var(--primary-deep))]",
        ghost:
          "bg-transparent text-foreground hover:bg-black/[0.04]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link:
          "text-primary underline-offset-4 hover:underline rounded-none",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-base",
        xl: "h-14 px-8 text-base",
        icon: "h-11 w-11 rounded-pill",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
