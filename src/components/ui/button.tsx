import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const variants = cva(
  "inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] px-5 font-display text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-60 md:h-10",
  {
    variants: {
      variant: {
        default: "bg-accent text-white hover:bg-accent/90",
        outline: "bg-white/[0.12] text-white hover:bg-white/20",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof variants> & { asChild?: boolean };

export const Button = React.forwardRef<HTMLButtonElement, Props>(({ className, variant, asChild, ...p }, ref) => {
  const C = asChild ? Slot : "button";
  return <C ref={ref} className={cn(variants({ variant }), className)} {...p} />;
});
Button.displayName = "Button";
