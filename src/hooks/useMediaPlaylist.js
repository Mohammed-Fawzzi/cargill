import { useCallback, useEffect, useMemo, useState } from "react";
import {
  MEDIA_IMAGE_HOLD_MS,
  buildMediaPlaylist,
  playlistKey,
} from "@/lib/mediaPlaylist";

const EMPTY_MEDIA = {
  want: false,
  visible: false,
  failed: false,
  finished: false,
  index: 0,
  src: "",
  raw: "",
};

export default function useMediaPlaylist({
  images = [],
  videos = [],
  fallbackImage = "",
  active = true,
  reducedMotion = false,
  imageHoldMs = MEDIA_IMAGE_HOLD_MS,
} = {}) {
  const playlist = useMemo(
    () => buildMediaPlaylist({ images, videos, fallbackImage }),
    [images, videos, fallbackImage],
  );
  const key = playlistKey(playlist);
  const [index, setIndex] = useState(0);
  const [media, setMedia] = useState(EMPTY_MEDIA);

  const current = playlist[index] || playlist[0] || null;
  const isVideoSlide = current?.type === "video";
  const isImageSlide = current?.type === "image";
  const slideSrc =
    (isImageSlide ? current?.src : current?.poster) || fallbackImage || "";
  const videoUrls = isVideoSlide && current?.src ? [current.src] : [];
  const videoVisible = Boolean(isVideoSlide && media.visible);

  const advance = useCallback(() => {
    if (playlist.length < 2) return;
    setIndex((value) => (value + 1) % playlist.length);
    setMedia(EMPTY_MEDIA);
  }, [playlist.length]);

  useEffect(() => {
    setIndex(0);
    setMedia(EMPTY_MEDIA);
  }, [key]);

  useEffect(() => {
    if (!active || reducedMotion) return undefined;
    if (!isImageSlide || playlist.length < 2) return undefined;
    const timer = window.setTimeout(advance, imageHoldMs);
    return () => window.clearTimeout(timer);
  }, [
    active,
    reducedMotion,
    isImageSlide,
    index,
    playlist.length,
    advance,
    imageHoldMs,
  ]);

  useEffect(() => {
    if (!isVideoSlide || !media.failed) return undefined;
    const timer = window.setTimeout(advance, 400);
    return () => window.clearTimeout(timer);
  }, [isVideoSlide, media.failed, index, advance]);

  return {
    playlist,
    index,
    current,
    isVideoSlide,
    isImageSlide,
    slideSrc,
    videoUrls,
    videoVisible,
    media,
    setMedia,
    advance,
  };
}
