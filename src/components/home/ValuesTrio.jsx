import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll } from "framer-motion";
import AccentHeading from "@/components/ui/AccentHeading";
import ScrollWords from "@/components/ui/ScrollWords";
import { useLocale } from "@/context/LocaleContext";
import { useSiteData } from "@/context/SiteDataContext";
import { t } from "@/lib/i18n";
import { UI } from "@/data/uiCopy";
import { easeOut } from "@/lib/motion";
import useMotionPrefs from "@/hooks/useMotionPrefs";

export default function ValuesTrio() {
  const { locale } = useLocale();
  const { contact } = useSiteData();
  const { reducedMotion } = useMotionPrefs();
  const paragraphRef = useRef(null);

  const about = t(contact?.about, locale);
  const heading = t(UI.valuesTitle, locale);
  const points = [
    t(UI.commitField, locale),
    t(UI.commitSupport, locale),
    t(UI.commitQuality, locale),
  ].filter(Boolean);

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ["start 0.85", "end 0.35"],
  });

  if (!about && !heading) return null;

  return (
    <motion.section
      data-home-bg="#0A0820"
      className="relative bg-transparent py-20 md:py-24"
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: easeOut }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            className="relative order-2 overflow-hidden rounded-3xl border border-white/8 bg-[#110E33] p-8 shadow-[0_24px_60px_rgba(10,8,32,0.45)] md:p-10 lg:order-1 lg:col-span-5"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: easeOut }}
          >
            <p className="text-xs font-medium tracking-wide text-brand-lime">
              {t(UI.valuesTagField, locale)}
            </p>
            <p
              className="mt-5 font-display text-6xl font-bold tracking-tight text-brand-lime md:text-7xl"
              dir="ltr"
            >
              {t(UI.experienceYears, locale)}
            </p>
            <p className="mt-3 font-display text-xl font-bold text-white">
              {t(UI.experienceBody, locale)}
            </p>

            {points.length ? (
              <ul className="mt-8 space-y-4 border-t border-white/10 pt-6">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-lime"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-white/70">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-lime transition-colors hover:text-white"
            >
              <span>{t(UI.learnMoreAbout, locale)}</span>
              <span aria-hidden="true">←</span>
            </Link>
          </motion.div>

          <div className="order-1 space-y-6 lg:order-2 lg:col-span-7">
            <motion.p
              className="text-xs font-medium tracking-wide text-brand-lime"
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, ease: easeOut }}
            >
              {t(UI.whoWeAre, locale)}
            </motion.p>

            {heading ? (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.45,
                  ease: easeOut,
                  delay: reducedMotion ? 0 : 0.12,
                }}
              >
                <AccentHeading
                  as="h2"
                  text={heading}
                  className="font-display text-3xl font-bold leading-tight text-white md:text-5xl"
                />
              </motion.div>
            ) : null}

            {about ? (
              <div ref={paragraphRef}>
                <ScrollWords
                  text={about}
                  progress={scrollYProgress}
                  reducedMotion={reducedMotion}
                  accentPhrase
                  className="text-base font-medium leading-relaxed text-white/62 md:text-lg"
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
