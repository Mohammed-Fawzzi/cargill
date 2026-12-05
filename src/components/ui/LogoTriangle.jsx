import React from "react";
import BrandCaMark from "@/components/ui/BrandCaMark";

export default function LogoTriangle({ className = "", style }) {
  return (
    <span className={`inline-flex ${className}`} style={style} aria-hidden="true">
      <BrandCaMark className="h-full w-full object-contain" />
    </span>
  );
}
