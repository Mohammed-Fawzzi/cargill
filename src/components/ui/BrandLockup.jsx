import React from "react";
import SiteLogo from "@/components/ui/SiteLogo";
import BrandSlogan from "@/components/ui/BrandSlogan";

export default function BrandLockup({
  className = "inline-flex flex-col items-start gap-3",
  logoClassName = "h-14 w-auto max-w-[7rem] object-contain",
  sloganClassName = "h-9 w-auto max-w-[16rem] object-contain object-right md:h-10",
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
      <BrandSlogan
        variant={variant}
        alt={alt}
        loading={loading}
        className={sloganClassName}
      />
    </div>
  );
}
