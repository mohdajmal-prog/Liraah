import React from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  eyebrowIcon?: React.ReactNode;
  title: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  action,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        className="pointer-events-none absolute inset-0 bg-emerald-radial opacity-80"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-14 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-semibold text-[#065F46]">
              {eyebrowIcon}
              <span>{eyebrow}</span>
            </p>
            <h1 className="mt-4 font-display text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#064E3B] sm:text-5xl lg:text-[3.25rem]">
              {title}
            </h1>
            {description && (
              <p className="mt-3.5 max-w-[56ch] text-[15px] leading-relaxed text-[#64748B] sm:text-lg">
                {description}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </div>
  );
}
