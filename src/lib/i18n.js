export const LOCALES = ["ar", "en"];
export const DEFAULT_LOCALE = "ar";
export const LOCALE_STORAGE_KEY = "cargill-locale";

export function isLocale(value) {
  return value === "ar" || value === "en";
}

function withTagline(text) {
  return String(text || "").replaceAll(
    /حلول زراعية متكاملة لحماية المحصول وتغذية النبات\.?/g,
    "نزرع الثقة لنحصد المستقبل",
  );
}

export function t(value, locale = DEFAULT_LOCALE) {
  if (typeof value === "string") return withTagline(value);
  if (!value || typeof value !== "object") return "";
  const primary = String(value[locale] ?? "").trim();
  if (primary) return withTagline(primary);
  const other = locale === "ar" ? value.en : value.ar;
  return withTagline(String(other ?? "").trim());
}

export function dirFor(locale) {
  return locale === "ar" ? "rtl" : "ltr";
}
