import { cn } from "@mono/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type * as React from "react";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive:
          "border-transparent bg-destructive text-white focus-visible:ring-destructive/20 [a&]:hover:bg-destructive/90",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        // Status tones (StatusLabel): tinted fill + border, readable (AA) text.
        success:
          "border-transparent bg-emerald-100 text-emerald-800 dark:border-emerald-500/35 dark:bg-emerald-500/12 dark:text-emerald-300",
        danger:
          "border-transparent bg-red-100 text-red-800 dark:border-red-500/35 dark:bg-red-500/12 dark:text-red-300",
        warning:
          "border-transparent bg-amber-100 text-amber-900 dark:border-amber-500/35 dark:bg-amber-500/12 dark:text-amber-300",
        info: "border-transparent bg-sky-100 text-sky-800 dark:border-sky-500/35 dark:bg-sky-500/12 dark:text-sky-300",
        neutral:
          "border-transparent bg-slate-200/70 text-slate-700 dark:bg-muted dark:text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

/**
 * Small inline label (shadcn/ui) for counts, categories and tags. Besides the shadcn variants it
 * has tinted status tones (`success`, `danger`, `warning`, `info`, `neutral`); for record status
 * prefer `StatusLabel`, which uses these tones as a pill.
 */
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Render the single child element (e.g. a link) instead of a `<span>`, keeping the styles. */
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
