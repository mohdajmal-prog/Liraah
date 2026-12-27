import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-full border border-[#E2E8F0] bg-white px-5 py-2 text-base text-[#064E3B] shadow-[0_1px_2px_rgba(6,78,59,0.04)] transition-[border-color,box-shadow] duration-200 placeholder:text-[#64748B] focus-visible:outline-none focus-visible:border-[#047857]/60 focus-visible:ring-4 focus-visible:ring-[#047857]/12 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };