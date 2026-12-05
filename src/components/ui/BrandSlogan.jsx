import React from "react";
import slogan from "@/assets/logo-slogan.png";
import sloganWhite from "@/assets/logo-slogan-white.png";

export default function BrandSlogan({
  className = "h-10 w-auto max-w-full object-contain",
  alt = "نزرع الثقة لنحصد المستقبل",
  loading,
  variant = "white",
}) {
  const src = variant === "white" ? sloganWhite : slogan;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
    />
  );
}
