import React from "react";
import BrandLockup from "@/components/ui/BrandLockup";
import { useLocale } from "@/context/LocaleContext";
import { t } from "@/lib/i18n";
import { UI } from "@/data/uiCopy";

export default function Loading({ label }) {
  const { locale } = useLocale();
  const text = label || t(UI.loading, locale);

  return (
    <div
      className="fixed inset-0 z-10 flex flex-col items-center justify-center bg-brand-black px-4"
      role="status"
      aria-live="polite"
      aria-label={text}
    >
      <div className="loading-logo-pulse flex shrink-0 items-center justify-center overflow-hidden px-2">
        <BrandLockup
          alt={text}
          loading="eager"
          className="inline-flex flex-col items-center gap-3 text-center"
          logoClassName="h-12 w-auto max-w-full object-contain sm:h-14"
          caClassName="h-20 w-auto max-w-[9rem] object-contain opacity-30 sm:h-24"
          sloganClassName="max-w-[18rem] text-sm font-semibold leading-snug text-white sm:text-base"
        />
      </div>
      <div className="mt-5 flex h-2 items-center gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="loading-dot-pulse inline-block h-2 w-2 rounded-full bg-brand-lime"
            style={{ animationDelay: `${dot * 0.18}s` }}
          />
        ))}
      </div>
      <span className="sr-only">{text}</span>
    </div>
  );
}
