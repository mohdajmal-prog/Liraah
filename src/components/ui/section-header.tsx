import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/motion";

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "See all",
  className,
  align = "left",
}: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <div className={cn("max-w-[40rem]", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[#047857]">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]"
              aria-hidden="true"
            />
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-[2rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#064E3B] sm:text-[2.55rem] lg:text-[2.85rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-3.5 max-w-[52ch] text-[15px] leading-relaxed text-[#64748B] sm:text-[17px]">
            {description}
          </p>
        )}
      </div>

      {href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#064E3B] shadow-[0_1px_2px_rgba(6,78,59,0.04)] transition-all duration-300 hover:border-[#A7F3D0] hover:bg-[#ECFDF5] sm:self-auto"
        >
          <span>{linkLabel}</span>
          <ArrowRight className="h-4 w-4 text-[#047857] transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </Reveal>
  );
}
