import { doc, getDoc } from "firebase/firestore";
import brandBanner from "@/assets/brand-banner.jpg";
import { db } from "@/lib/firebase";
import {
  asString,
  emptyLocalized,
  readLocalized,
  readStringList,
} from "@/services/cms/parse";

function emptySocial() {
  return {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  };
}

function pickSocialUrl(links, host) {
  return links.find((item) => item.toLowerCase().includes(host)) ?? "";
}

function readSocial(raw, socialLinks) {
  const base = emptySocial();
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    base.facebook = asString(raw.facebook);
    base.instagram = asString(raw.instagram);
    base.linkedin = asString(raw.linkedin);
    base.youtube = asString(raw.youtube);
  }

  return {
    facebook: base.facebook || pickSocialUrl(socialLinks, "facebook.com"),
    instagram: base.instagram || pickSocialUrl(socialLinks, "instagram.com"),
    linkedin: base.linkedin || pickSocialUrl(socialLinks, "linkedin.com"),
    youtube: base.youtube || pickSocialUrl(socialLinks, "youtube.com"),
  };
}

export function emptyCompanyContact() {
  return {
    companyName: emptyLocalized(),
    aboutHeading: emptyLocalized(),
    about: emptyLocalized(),
    aboutImageUrl: brandBanner,
    aboutVideoUrl: "",
    vision: emptyLocalized(),
    mission: emptyLocalized(),
    logoUrl: "",
    bannerUrl: brandBanner,
    videoUrl: "",
    heading: emptyLocalized(),
    subtitle: emptyLocalized(),
    description: emptyLocalized(),
    address: emptyLocalized(),
    phones: [],
    emails: [],
    social: emptySocial(),
    mapUrl: "",
    updatedAt: null,
  };
}

export async function getCompanyContact() {
  const snap = await getDoc(doc(db, "contact", "page"));
  if (!snap.exists()) return emptyCompanyContact();

  const data = snap.data();
  const phones = readStringList(data.phones);
  const emails = readStringList(data.emails)
    .flatMap((item) => item.split(/\s+/))
    .filter((item) => item.includes("@"));
  const legacyEmail = asString(data.email);
  const socialLinks = readStringList(data.socialLinks);
  const address = readLocalized(data, "address");

  return {
    companyName: {
      ar: "كارجيل للكيماويات",
      en: "Cargill for chemicals",
    },
    aboutHeading: readLocalized(data, "aboutHeading"),
    about: readLocalized(data, "about"),
    aboutImageUrl: asString(data.aboutImageUrl) || brandBanner,
    aboutVideoUrl: asString(data.aboutVideoUrl || data.videoUrl || data.heroVideoUrl),
    vision: readLocalized(data, "vision"),
    mission: readLocalized(data, "mission"),
    logoUrl: asString(data.logoUrl),
    bannerUrl: asString(data.bannerUrl) || brandBanner,
    videoUrl: asString(data.videoUrl || data.aboutVideoUrl || data.heroVideoUrl),
    heading: readLocalized(data, "heading"),
    subtitle: readLocalized(data, "subtitle"),
    description: readLocalized(data, "description"),
    address: {
      ar: address.ar.replaceAll("الكيلو 13", "الكيلو 12").replaceAll("كيلو 13", "كيلو 12"),
      en: address.en.replace(/km\s*13/gi, "Km 12"),
    },
    phones,
    emails: emails.length > 0 ? emails : legacyEmail ? [legacyEmail] : [],
    social: readSocial(data.social, socialLinks),
    mapUrl: asString(data.mapUrl) || asString(data.mapEmbedUrl),
    updatedAt: data.updatedAt ?? null,
  };
}
