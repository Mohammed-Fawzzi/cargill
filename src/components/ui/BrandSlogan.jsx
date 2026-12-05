import React from "react";
import { useLocale } from "@/context/LocaleContext";
import { t } from "@/lib/i18n";
import { UI } from "@/data/uiCopy";
import slogan from "@/assets/logo-slogan.png";
import sloganWhite from "@/assets/logo-slogan-white.png";

export default function BrandSlogan({
  className = "h-10 w-auto max-w-full object-contain",
  alt = "",
  loading,
  variant = "white",
}) {
  const { locale } = useLocale();
  const text = t(UI.brandSlogan, locale);
  const src = variant === "white" ? sloganWhite : slogan;

  return (
    <img
      src={src}
      alt={alt || text || "نزرع الثقة لنحصد المستقبل"}
      className={className}
      loading={loading}
    />
  );
}
