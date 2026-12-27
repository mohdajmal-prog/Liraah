import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
}: {
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center leading-none select-none", className)}>
      <Image
        src="/images/liraah-logo-green.png"
        alt="LIRAAH logo"
        width={1200}
        height={398}
        sizes="(min-width: 1024px) 13rem, (min-width: 640px) 11rem, 9.5rem"
        loading="eager"
        className="h-auto w-[9.5rem] object-contain sm:w-[11rem] lg:w-[12.5rem]"
      />
    </span>
  );
}
