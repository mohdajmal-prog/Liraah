import React from "react";
import { ArrowRight, SearchX } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-[1.5rem] border border-[#E2E8F0] bg-white px-6 py-14 text-center",
        className
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#047857]">
        {icon ?? <SearchX className="h-7 w-7" />}
      </div>
      <div className="space-y-1.5">
        <p className="font-display text-lg font-bold text-[#064E3B]">{title}</p>
        {description && (
          <p className="max-w-sm text-sm leading-relaxed text-[#64748B]">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function ResetFiltersButton({ onReset }: { onReset: () => void }) {
  return (
    <button
      type="button"
      onClick={onReset}
      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-emerald-gradient px-6 text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857] active:translate-y-0 active:scale-[0.98]"
    >
      <ArrowRight className="h-4 w-4 -rotate-90" />
      Reset filters
    </button>
  );
}