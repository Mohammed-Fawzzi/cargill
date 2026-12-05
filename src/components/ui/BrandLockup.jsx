import React from "react";
import SiteLogo from "@/components/ui/SiteLogo";
import BrandCaMark from "@/components/ui/BrandCaMark";
import BrandSlogan from "@/components/ui/BrandSlogan";

export default function BrandLockup({
  className = "inline-flex flex-col items-start gap-3",
  logoClassName = "h-10 w-auto max-w-[180px] object-contain",
  caClassName = "h-20 w-auto max-w-[8rem] object-contain opacity-30",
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
      <div className="relative isolate inline-flex items-center justify-center px-6 py-4">
        {showCa ? (
          <BrandCaMark
            variant={variant}
            loading={loading}
            decorative
            className={`pointer-events-none absolute left-1/2 top-1/2 z-0 max-w-none -translate-x-1/2 -translate-y-1/2 ${caClassName}`}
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
