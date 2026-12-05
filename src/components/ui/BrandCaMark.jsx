import React from "react";
import logoCa from "@/assets/logo-ca.png";
import logoCaWhite from "@/assets/logo-ca-white.png";

export default function BrandCaMark({
  className = "h-16 w-auto object-contain opacity-90",
  alt = "",
  loading,
  variant = "white",
  decorative = true,
}) {
  const src = variant === "white" ? logoCaWhite : logoCa;

  return (
    <img
      src={src}
      alt={decorative ? "" : alt || "CA"}
      className={className}
      loading={loading}
      aria-hidden={decorative ? "true" : undefined}
    />
  );
}
