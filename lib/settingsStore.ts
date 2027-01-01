import { promises as fs } from "fs";
import path from "path";
import {
  DEFAULT_SITE_SETTINGS,
  type SiteSettings,
  sanitizeWhatsappNumber,
} from "./settingsTypes";

const DATA_DIR = path.join(process.cwd(), "data");
const SETTINGS_FILE = path.join(DATA_DIR, "site-settings.json");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

async function ensureDir(dir: string) {
  await fs.mkdir(dir, { recursive: true });
}

function mergeWithDefaults(partial: Partial<SiteSettings>): SiteSettings {
  return {
    siteName: partial.siteName?.trim() || DEFAULT_SITE_SETTINGS.siteName,
    logoUrl:
      typeof partial.logoUrl === "string" && partial.logoUrl.trim() !== ""
        ? partial.logoUrl.trim()
        : null,
    faviconUrl:
      typeof partial.faviconUrl === "string" && partial.faviconUrl.trim() !== ""
        ? partial.faviconUrl.trim()
        : null,
    contact: {
      phoneDisplay:
        partial.contact?.phoneDisplay?.trim() ||
        DEFAULT_SITE_SETTINGS.contact.phoneDisplay,
      phoneSchema:
        partial.contact?.phoneSchema?.trim() ||
        partial.contact?.phoneDisplay?.trim() ||
        DEFAULT_SITE_SETTINGS.contact.phoneSchema,
      whatsappNumber:
        sanitizeWhatsappNumber(partial.contact?.whatsappNumber || "") ||
        DEFAULT_SITE_SETTINGS.contact.whatsappNumber,
      email:
        partial.contact?.email?.trim() || DEFAULT_SITE_SETTINGS.contact.email,
      address:
        partial.contact?.address?.trim() ||
        DEFAULT_SITE_SETTINGS.contact.address,
      postalCode:
        partial.contact?.postalCode?.trim() ||
        DEFAULT_SITE_SETTINGS.contact.postalCode,
      mapEmbedUrl:
        partial.contact?.mapEmbedUrl?.trim() ||
        DEFAULT_SITE_SETTINGS.contact.mapEmbedUrl,
    },
    social: {
      tripadvisor:
        partial.social?.tripadvisor?.trim() ||
        DEFAULT_SITE_SETTINGS.social.tripadvisor,
      instagram:
        partial.social?.instagram?.trim() ||
        DEFAULT_SITE_SETTINGS.social.instagram,
      tiktok:
        partial.social?.tiktok?.trim() || DEFAULT_SITE_SETTINGS.social.tiktok,
    },
    banners: {
      toursHero:
        partial.banners?.toursHero?.trim() ||
        DEFAULT_SITE_SETTINGS.banners.toursHero,
      aboutHero:
        partial.banners?.aboutHero?.trim() ||
        DEFAULT_SITE_SETTINGS.banners.aboutHero,
      aboutWhyChooseUs:
        partial.banners?.aboutWhyChooseUs?.trim() ||
        DEFAULT_SITE_SETTINGS.banners.aboutWhyChooseUs,
    },
    heroSlides:
      Array.isArray(partial.heroSlides) && partial.heroSlides.length > 0
        ? partial.heroSlides.map((s, idx) => ({
            id: s.id || `hero-${idx + 1}`,
            src: s.src?.trim() || "/background1.jpg",
            alt: s.alt?.trim() || `Cycling Tour Bali - Slide ${idx + 1}`,
          }))
        : DEFAULT_SITE_SETTINGS.heroSlides,
    tourHighlights:
      Array.isArray(partial.tourHighlights) && partial.tourHighlights.length > 0
        ? partial.tourHighlights.map((h, idx) => ({
            id: h.id || `hl-${idx + 1}`,
            image: h.image?.trim() || "/photo1.jpg",
            title: h.title?.trim() || `Highlight ${idx + 1}`,
            description: h.description?.trim() || "",
            delay: typeof h.delay === "number" ? h.delay : (idx + 1) * 400,
          }))
        : DEFAULT_SITE_SETTINGS.tourHighlights,
    galleryImages:
      Array.isArray(partial.galleryImages) && partial.galleryImages.length > 0
        ? partial.galleryImages.map((g, idx) => ({
            id: g.id || `gal-${idx + 1}`,
            src: g.src?.trim() || "/gallery/image1.jpg",
            alt: g.alt?.trim() || `Bali Fantastic Cycling Photo ${idx + 1}`,
            width: typeof g.width === "number" && g.width > 0 ? g.width : 1344,
            height:
              typeof g.height === "number" && g.height > 0 ? g.height : 756,
          }))
        : DEFAULT_SITE_SETTINGS.galleryImages,
  };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const raw = await fs.readFile(SETTINGS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteSettings>;
    return mergeWithDefaults(parsed);
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function saveSiteSettings(
  next: Partial<SiteSettings>
): Promise<SiteSettings> {
  await ensureDir(DATA_DIR);
  const current = await getSiteSettings();
  const merged = mergeWithDefaults({
    ...current,
    ...next,
    contact: { ...current.contact, ...(next.contact || {}) },
    social: { ...current.social, ...(next.social || {}) },
    banners: { ...current.banners, ...(next.banners || {}) },
  });
  await fs.writeFile(SETTINGS_FILE, JSON.stringify(merged, null, 2), "utf8");
  return merged;
}
