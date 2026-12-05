import React from "react";
import SiteLogo from "@/components/ui/SiteLogo";
import BrandCaMark from "@/components/ui/BrandCaMark";
import BrandSlogan from "@/components/ui/BrandSlogan";

export default function BrandLockup({
  className = "inline-flex flex-col items-start gap-3",
  logoClassName = "h-10 w-auto max-w-[180px] object-contain",
  caClassName = "h-16 w-auto max-w-[7rem] object-contain opacity-25",
  sloganClassName = "max-w-[16rem] text-sm font-semibold leading-snug text-white",
  alt = "",
  variant = "white",
  loading,
  showLogo = true,
  showCa = true,
  showSlogan = true,
}) {
  return (
    <div className={className}>
      <div className="relative inline-flex items-center justify-center">
        {showCa ? (
          <BrandCaMark
            variant={variant}
            loading={loading}
            decorative
            className={`pointer-events-none absolute start-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 ${caClassName}`}
          />
        ) : null}
        {showLogo ? (
          <SiteLogo
            variant={variant}
            alt={alt}
            loading={loading}
            className={`relative z-10 ${logoClassName}`}
          />
        ) : null}
      </div>
      {showSlogan ? <BrandSlogan className={sloganClassName} /> : null}
    </div>
  );
}
