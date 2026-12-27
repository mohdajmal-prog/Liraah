import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border border-transparent px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-emerald-gradient text-white",
        secondary: "bg-[#047857] text-white",
        soft: "bg-[#ECFDF5] text-[#064E3B]",
        neutral: "bg-[#F8FAFC] text-[#064E3B] border border-[#E2E8F0]",
        discount: "bg-emerald-gradient text-white",
        accent: "border-[#A7F3D0] bg-[#ECFDF5] text-[#064E3B]",
      },
    },
    defaultVariants: {
      variant: "soft",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}