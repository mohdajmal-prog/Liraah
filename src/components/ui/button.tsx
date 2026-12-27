import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-base font-medium transition-all duration-250 cursor-pointer select-none disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]",
  {
    variants: {
      variant: {
        primary:
          "liraah-primary-gradient bg-[#064E3B] text-white shadow-[0_8px_22px_-12px_rgba(18,61,45,.45)] hover:bg-[#064E3B] hover:shadow-[0_12px_28px_-14px_rgba(18,61,45,.5)]",
        secondary:
          "bg-[#ECFDF5] text-[#064E3B] hover:bg-[#ECFDF5] hover:shadow-sm",
        outline:
          "border border-[#E2E8F0] bg-white text-[#064E3B] hover:border-[#047857]/55 hover:bg-[#F8FAFC]",
        ghost: "text-[#064E3B] hover:bg-[#F8FAFC]",
        subtle: "bg-[#F8FAFC] text-[#064E3B] hover:bg-[#ECFDF5]",
        darkSoft: "bg-emerald-gradient text-white hover:brightness-105",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-[15px]",
        lg: "h-13 px-8 text-base font-semibold",
        icon: "h-11 w-11 p-0",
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
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };