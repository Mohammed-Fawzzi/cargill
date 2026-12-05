import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AccentHeading from "@/components/ui/AccentHeading";
import BrandCaMark from "@/components/ui/BrandCaMark";
import SplitArrowButton from "@/components/ui/SplitArrowButton";
import { useLocale } from "@/context/LocaleContext";
import { useSiteData } from "@/context/SiteDataContext";
import { toTelHref, toWhatsAppHref } from "@/lib/phone";
import { t } from "@/lib/i18n";
import { UI } from "@/data/uiCopy";
import { easeOut } from "@/lib/motion";
import useMotionPrefs from "@/hooks/useMotionPrefs";

export default function GrowTogetherBanner() {
  const { locale } = useLocale();
  const { contact } = useSiteData();
  const { reducedMotion } = useMotionPrefs();
  const phone = contact?.phones?.[0] || "";
  const phoneHref = toTelHref(phone);
  const waHref = toWhatsAppHref(phone, t(UI.askAgronomistMessage, locale));
  const title = t(UI.growTogetherTitle, locale);
  const body = t(UI.growTogetherBody, locale);
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, amount: 0.45 });

  return (
    <motion.section
      data-home-bg="#0A0820"
      className="bg-transparent py-14 md:py-16"
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: easeOut }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-l from-[#110E33] to-[#181347] p-8 md:p-14">
          <BrandCaMark className="pointer-events-none absolute -end-6 -top-8 h-40 w-auto rotate-[12deg] object-contain opacity-[0.14] md:h-52" />
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <p className="text-xs font-medium tracking-wide text-brand-lime">
                {t(UI.growTogetherEyebrow, locale)}
              </p>

              <div ref={headingRef} className="overflow-hidden py-[0.08em]">
                <motion.div
                  initial={reducedMotion ? false : { y: "110%" }}
                  animate={
                    inView || reducedMotion ? { y: "0%" } : { y: "110%" }
                  }
                  transition={{ duration: 0.7, ease: easeOut }}
                >
                  <AccentHeading
                    as="h2"
                    text={title}
                    className="font-display text-3xl font-bold text-white md:text-5xl"
                  />
                </motion.div>
              </div>

              {body ? (
                <p className="max-w-xl text-base leading-relaxed text-white/60">
                  {body}
                </p>
              ) : null}
            </div>

            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-4 lg:flex-col lg:justify-end">
              {phoneHref ? (
                <SplitArrowButton
                  href={phoneHref}
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  <span dir="ltr">{phone}</span>
                </SplitArrowButton>
              ) : null}
              {waHref ? (
                <SplitArrowButton
                  href={waHref}
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  {t(UI.requestFarmVisit, locale)}
                </SplitArrowButton>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
