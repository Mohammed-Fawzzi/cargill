export const MEDIA_IMAGE_HOLD_MS = 5200;

export function buildMediaPlaylist({
  images = [],
  videos = [],
  fallbackImage = "",
} = {}) {
  const items = [];
  const seen = new Set();

  const push = (type, src, poster = "") => {
    const value = String(src || "").trim();
    if (!value) return;
    const key = `${type}:${value}`;
    if (seen.has(key)) return;
    seen.add(key);
    items.push({
      type,
      src: value,
      poster: String(poster || "").trim(),
    });
  };

  const imageList = (Array.isArray(images) ? images : [images])
    .map((item) => String(item || "").trim())
    .filter(Boolean);
  const videoList = (Array.isArray(videos) ? videos : [videos])
    .map((item) => String(item || "").trim())
    .filter(Boolean);

  const max = Math.max(imageList.length, videoList.length);
  for (let index = 0; index < max; index += 1) {
    const image = imageList[index] || "";
    const video = videoList[index] || "";
    if (image) push("image", image);
    if (video) push("video", video, image || imageList[0] || "");
  }

  if (!items.some((item) => item.type === "image") && fallbackImage) {
    push("image", fallbackImage);
  }

  return items;
}

export function playlistKey(playlist = []) {
  return playlist.map((item) => `${item.type}:${item.src}`).join("|");
}
