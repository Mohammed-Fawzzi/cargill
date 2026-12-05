import React from "react";
import { useLocale } from "@/context/LocaleContext";
import { t } from "@/lib/i18n";
import { UI } from "@/data/uiCopy";

export default function BrandSlogan({
  className = "text-2xl font-extrabold leading-none tracking-tight text-white",
  as: Tag = "p",
}) {
  const { locale } = useLocale();
  const text = t(UI.brandSlogan, locale);
  if (!text) return null;

  return (
    <Tag
      className={`font-cairo ${className}`}
      dir={locale === "en" ? "ltr" : "rtl"}
    >
      {text}
    </Tag>
  );
}
