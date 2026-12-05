import React, { useEffect, useMemo, useRef, useState } from "react";
import SafeImage from "@/components/ui/SafeImage";
import {
  normalizeImageUrl,
  resolvePlayableVideoUrl,
  shouldPlayHeroVideo,
} from "@/lib/image";
import { MEDIA_IMAGE_HOLD_MS } from "@/lib/mediaPlaylist";

export default function SafeMedia({
  src,
  videoUrl = "",
  alt = "",
  className = "",
  loading = "lazy",
  width,
  sizes,
  loop = true,
  ...props
}) {
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState("image");
  const videoSrc = useMemo(
    () => resolvePlayableVideoUrl(videoUrl),
    [videoUrl],
  );
  const poster = useMemo(
    () =>
      src
        ? normalizeImageUrl(src, {
            width: typeof width === "number" ? width : 960,
            quality: 75,
          })
        : "",
    [src, width],
  );
  const canPlayVideo = Boolean(videoSrc && !failed && shouldPlayHeroVideo());
  const hasBoth = Boolean(src && canPlayVideo);
  const showVideo = canPlayVideo && (!hasBoth || phase === "video");
  const showImage = Boolean(src) && (!showVideo || !visible);

  useEffect(() => {
    setFailed(false);
    setVisible(false);
    setPhase(src ? "image" : "video");
  }, [videoSrc, src]);

  useEffect(() => {
    if (!hasBoth) return undefined;
    if (phase !== "image") return undefined;
    const timer = window.setTimeout(() => setPhase("video"), MEDIA_IMAGE_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [hasBoth, phase, src, videoSrc]);

  useEffect(() => {
    const node = videoRef.current;
    if (!node || !showVideo) return undefined;

    const onReady = () => {
      const run = node.play();
      if (run?.then) {
        run
          .then(() => setVisible(true))
          .catch(() => setFailed(true));
        return;
      }
      setVisible(true);
    };
    const onError = () => setFailed(true);
    const onEnded = () => {
      if (!hasBoth) return;
      setVisible(false);
      setPhase("image");
      try {
        node.pause();
        node.currentTime = 0;
      } catch {}
    };

    node.addEventListener("canplay", onReady);
    node.addEventListener("loadeddata", onReady);
    node.addEventListener("error", onError);
    node.addEventListener("ended", onEnded);

    try {
      node.load();
      if (node.readyState >= 2) onReady();
    } catch {
      setFailed(true);
    }

    return () => {
      node.removeEventListener("canplay", onReady);
      node.removeEventListener("loadeddata", onReady);
      node.removeEventListener("error", onError);
      node.removeEventListener("ended", onEnded);
      try {
        node.pause();
      } catch {}
    };
  }, [showVideo, videoSrc, hasBoth]);

  if (!src && !canPlayVideo) return null;

  if (!canPlayVideo) {
    return (
      <SafeImage
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        width={width}
        sizes={sizes}
        {...props}
      />
    );
  }

  return (
    <>
      {showImage ? (
        <SafeImage
          src={src}
          alt={alt}
          className={className}
          loading={loading}
          width={width}
          sizes={sizes}
          {...props}
        />
      ) : null}
      {showVideo ? (
        <video
          ref={videoRef}
          className={className}
          style={{
            opacity: visible ? 1 : 0,
            ...(src
              ? { position: "absolute", inset: 0, height: "100%", width: "100%" }
              : null),
          }}
          src={videoSrc}
          muted
          playsInline
          autoPlay
          loop={hasBoth ? false : loop}
          preload="metadata"
          poster={poster || undefined}
          aria-hidden="true"
        />
      ) : null}
    </>
  );
}
