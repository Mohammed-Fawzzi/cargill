import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import SafeImage from "@/components/ui/SafeImage";
import AccentHeading from "@/components/ui/AccentHeading";
import CategoryStrip from "@/components/home/CategoryStrip";
import HeroMedia from "@/components/ui/HeroMedia";
import { useLocale } from "@/context/LocaleContext";
import { useSiteData } from "@/context/SiteDataContext";
import brandBanner from "@/assets/brand-banner.jpg";
import { HERO_VIDEO_URL } from "@/config/media";
import { toWhatsAppHref } from "@/lib/phone";
import { t } from "@/lib/i18n";
import { UI } from "@/data/uiCopy";
import { easeOut } from "@/lib/motion";
import { getDrivePosterUrl, warnMissingMedia } from "@/lib/image";
import useMotionPrefs from "@/hooks/useMotionPrefs";

const SPROUT = [0.22, 1, 0.36, 1];
const INTRO_EASE = [0.76, 0, 0.24, 1];
const IMAGE_HOLD_MS = 5200;

function HeadlineReveal({ text, reducedMotion, active }) {
  const lines = useMemo(() => {
    const raw = String(text || "").trim();
    if (!raw) return [];
    const parts = raw.split(/\n+/).map((line) => line.trim()).filter(Boolean);
    return parts.length ? parts : [raw];
  }, [text]);

  if (!lines.length) return null;

  return (
    <h1 className="mt-4 max-w-[18ch] break-words font-display text-[clamp(2.15rem,8vw,4.75rem)] font-black leading-[1.35] text-white sm:mt-[18px] md:max-w-[980px] md:text-[clamp(2.5rem,6.5vw,4.75rem)] md:leading-[1.15]">
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden px-[0.04em] py-[0.1em]">
          <motion.span
            className="block"
            initial={reducedMotion || !active ? false : { y: "110%" }}
            animate={active ? { y: "0%" } : { y: reducedMotion ? "0%" : "110%" }}
            transition={{
              duration: 0.55,
              delay: reducedMotion || !active ? 0 : 0.04 + index * 0.08,
              ease: SPROUT,
            }}
          >
            {index === lines.length - 1 ? (
              <AccentHeading as="span" text={line} />
            ) : (
              line
            )}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function HeroPoster({ src, animate, entered, reducedMotion }) {
  if (!src) return <div className="absolute inset-0 bg-[#0A0820]" />;
  return (
    <motion.div
      className="absolute inset-0 origin-center will-change-transform backface-hidden"
      initial={animate && entered && !reducedMotion ? { scale: 1 } : false}
      animate={{ scale: animate && entered && !reducedMotion ? 1.06 : 1 }}
      transition={{
        duration: animate && entered && !reducedMotion ? 5.6 : 0,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      <SafeImage
        src={src}
        alt=""
        width={1920}
        loading="eager"
        fetchPriority="high"
        className="h-full w-full object-cover object-top"
        aria-hidden="true"
      />
    </motion.div>
  );
}

export default function HeroSection({
  section,
  entranceReady = true,
  videoPosterUrl = "",
}) {
  const { locale } = useLocale();
  const { contact } = useSiteData();
  const { reducedMotion } = useMotionPrefs();
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(Boolean(entranceReady));
  const [media, setMedia] = useState({
    want: false,
    visible: false,
    failed: false,
    finished: false,
    index: 0,
    src: "",
    raw: "",
  });

  const slides = useMemo(() => section?.data?.slides || [], [section?.data?.slides]);
  const playlist = useMemo(() => {
    const items = [];
    const seen = new Set();
    const push = (type, src, poster = "") => {
      const value = String(src || "").trim();
      if (!value) return;
      const key = `${type}:${value}`;
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ type, src: value, poster: String(poster || "").trim() });
    };

    slides.forEach((item) => {
      const imageUrl =
        typeof item?.imageUrl === "string" ? item.imageUrl.trim() : "";
      const videoUrl =
        typeof item?.videoUrl === "string" ? item.videoUrl.trim() : "";
      if (imageUrl) push("image", imageUrl);
      if (videoUrl) push("video", videoUrl, imageUrl);
    });

    const sectionImage =
      typeof section?.data?.imageUrl === "string"
        ? section.data.imageUrl.trim()
        : "";
    const sectionVideo =
      typeof section?.data?.videoUrl === "string"
        ? section.data.videoUrl.trim()
        : "";
    if (sectionImage) push("image", sectionImage);
    if (sectionVideo) push("video", sectionVideo, sectionImage);
    if (HERO_VIDEO_URL) push("video", HERO_VIDEO_URL, sectionImage || videoPosterUrl);
    if (!items.some((item) => item.type === "image")) {
      push("image", brandBanner);
    }

    return items;
  }, [slides, section?.data?.imageUrl, section?.data?.videoUrl, videoPosterUrl]);

  const current = playlist[playlistIndex] || playlist[0] || null;
  const isVideoSlide = current?.type === "video";
  const isImageSlide = current?.type === "image";
  const slideSrc =
    (isImageSlide ? current?.src : current?.poster) ||
    videoPosterUrl ||
    brandBanner;
  const videoUrls = isVideoSlide && current?.src ? [current.src] : [];
  const poster = slideSrc;
  const headlineSlide = slides.find((item) => t(item?.title, locale)) || slides[0];
  const title = t(headlineSlide?.title, locale);
  const body = t(headlineSlide?.body, locale);
  const phone = contact?.phones?.[0] || "";
  const waHref = toWhatsAppHref(phone, t(UI.askAgronomistMessage, locale));
  const videoVisible = Boolean(isVideoSlide && media.visible);

  const advancePlaylist = () => {
    if (playlist.length < 2) return;
    setPlaylistIndex((value) => (value + 1) % playlist.length);
    setMedia({
      want: false,
      visible: false,
      failed: false,
      finished: false,
      index: 0,
      src: "",
      raw: "",
    });
  };

  useEffect(() => {
    if (entranceReady) setEntered(true);
  }, [entranceReady]);

  const playlistKey = playlist.map((item) => `${item.type}:${item.src}`).join("|");
  useEffect(() => {
    setPlaylistIndex(0);
  }, [playlistKey]);

  useEffect(() => {
    warnMissingMedia("homepage/hero.images", slideSrc || section?.data?.imageUrl);
  }, [slideSrc, section?.data?.imageUrl]);

  useEffect(() => {
    const src = videoUrls[0];
    if (!src || typeof document === "undefined") return undefined;
    const existing = document.head.querySelector(`link[data-hero-video-preload="${src}"]`);
    if (existing) return undefined;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "video";
    link.href = src;
    link.dataset.heroVideoPreload = src;
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, [videoUrls]);

  useEffect(() => {
    if (!entered || reducedMotion) return undefined;
    if (!isImageSlide || playlist.length < 2) return undefined;
    const timer = window.setTimeout(advancePlaylist, IMAGE_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [entered, reducedMotion, isImageSlide, playlistIndex, playlist.length]);

  useEffect(() => {
    if (!isVideoSlide || !media.failed) return undefined;
    const timer = window.setTimeout(advancePlaylist, 400);
    return () => window.clearTimeout(timer);
  }, [isVideoSlide, media.failed, playlistIndex]);

  useEffect(() => {
    if (!entered) {
      setReady(false);
      return undefined;
    }
    const timer = window.setTimeout(
      () => setReady(true),
      reducedMotion ? 0 : 900,
    );
    return () => window.clearTimeout(timer);
  }, [reducedMotion, entered]);

  if (!title && !body && !playlist.length) return null;

  const delay = reducedMotion || !entered ? 0 : 0.05;
  const showMotion = entered && !reducedMotion;

  return (
    <>
      <section data-home-bg="#0A0820" className="relative isolate bg-transparent">
        <div
          data-home-hero-media
          className="absolute inset-0 overflow-hidden"
        >
          <AnimatePresence mode="sync" initial={false}>
            {slideSrc ? (
              <motion.div
                key={`${playlistIndex}-${slideSrc}`}
                className="absolute inset-0 overflow-hidden"
                initial={showMotion && isImageSlide ? { opacity: 0 } : false}
                animate={{ opacity: videoVisible ? 0 : 1 }}
                exit={showMotion && isImageSlide ? { opacity: 0 } : undefined}
                transition={{
                  duration: showMotion ? 0.5 : 0,
                  ease: easeOut,
                }}
              >
                <HeroPoster
                  src={slideSrc}
                  animate={isImageSlide && !videoVisible}
                  entered={entered}
                  reducedMotion={reducedMotion}
                />
              </motion.div>
            ) : (
              <div className="absolute inset-0 bg-[#0A0820]" />
            )}
          </AnimatePresence>
          <HeroMedia
            key={`hero-video-${playlistIndex}-${videoUrls[0] || "none"}`}
            videoUrls={videoUrls}
            posterUrl={poster}
            ready={Boolean(isVideoSlide && entered)}
            playWhen={entered && isVideoSlide}
            loop={false}
            slot="home"
            onStateChange={setMedia}
            onPlaylistEnd={advancePlaylist}
          />
          <motion.div
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,8,32,0.92)_0%,rgba(10,8,32,0.4)_55%,rgba(10,8,32,0.15)_100%)]"
            aria-hidden="true"
            initial={false}
            animate={{ opacity: entered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: SPROUT }}
          />
          <motion.div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,8,32,0.25)_0%,transparent_28%,transparent_50%,#0A0820_100%)]"
            aria-hidden="true"
            initial={false}
            animate={{ opacity: entered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: SPROUT }}
          />
        </div>

        <div className="relative z-30 mx-auto flex min-h-[min(860px,100svh)] max-w-[1320px] flex-col px-4 pb-[170px] pt-[calc(var(--navbar-height)+var(--ticker-height)+2.75rem)] sm:px-6 md:pb-[200px] md:pt-[calc(var(--navbar-height)+var(--ticker-height)+3.25rem)]">
          {title ? (
            <HeadlineReveal
              text={title}
              reducedMotion={reducedMotion}
              active={entered}
            />
          ) : null}

          {body ? (
            <motion.p
              className="mt-5 max-w-[34rem] text-[16px] leading-[1.7] text-white/78 sm:mt-6 sm:text-[19px] md:text-[21px]"
              initial={false}
              animate={
                entered
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 14 }
              }
              transition={{
                duration: 0.4,
                delay: delay + 0.12,
                ease: easeOut,
              }}
            >
              {body}
            </motion.p>
          ) : null}

          <motion.div
            className="mt-7 flex flex-wrap gap-3.5 sm:mt-8"
            initial={false}
            animate={
              entered
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={{
              duration: 0.4,
              delay: delay + 0.18,
              ease: easeOut,
            }}
          >
            <Link
              to="/products"
              className="inline-flex max-w-full items-center justify-center rounded-lg bg-brand-lime px-5 py-3.5 text-center text-base font-semibold text-[#0A0820] transition-colors hover:bg-brand-lime-hover sm:px-[30px] sm:py-[17px] sm:text-[17px]"
            >
              {t(UI.browseProducts, locale)} ←
            </Link>
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center justify-center rounded-lg border border-white/28 px-5 py-3.5 text-center text-base text-white transition-colors hover:border-brand-lime hover:text-brand-lime sm:px-[30px] sm:py-[17px] sm:text-[17px]"
              >
                {t(UI.askAgronomist, locale)}
              </a>
            ) : null}
          </motion.div>
        </div>
      </section>

      <CategoryStrip ready={ready} />
    </>
  );
}
