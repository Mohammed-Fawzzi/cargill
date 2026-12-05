import React from "react";
import SiteLogo from "@/components/ui/SiteLogo";
import BrandCaMark from "@/components/ui/BrandCaMark";
import BrandSlogan from "@/components/ui/BrandSlogan";

export default function BrandLockup({
  className = "inline-flex flex-col items-start gap-3",
  logoClassName = "h-10 w-auto max-w-[180px] object-contain",
  caClassName = "h-12 w-auto max-w-[5.5rem] object-contain",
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
      {showLogo ? (
        <SiteLogo
          variant={variant}
          alt={alt}
          loading={loading}
          className={logoClassName}
        />
      ) : null}
      {showCa ? (
        <BrandCaMark
          variant={variant}
          loading={loading}
          decorative={false}
          alt={alt || "CA"}
          className={caClassName}
        />
      ) : null}
      {showSlogan ? <BrandSlogan className={sloganClassName} /> : null}
    </div>
  );
}
