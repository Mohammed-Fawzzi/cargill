import React from "react";
import SiteLogo from "@/components/ui/SiteLogo";
import BrandSlogan from "@/components/ui/BrandSlogan";

export default function BrandLockup({
  className = "inline-flex flex-col items-start gap-2.5",
  logoClassName = "h-14 w-auto max-w-[7rem] object-contain",
  sloganClassName = "max-w-[16rem] text-sm font-semibold leading-snug text-white md:text-base",
  alt = "",
  variant = "white",
  loading,
}) {
  return (
    <div className={className}>
      <SiteLogo
        variant={variant}
        alt={alt}
        loading={loading}
        className={logoClassName}
      />
      <BrandSlogan className={sloganClassName} />
    </div>
  );
}
