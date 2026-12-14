import { createSection, defaultAnimation, defaultCardStyle, defaultPlayback, defaultSectionLayout, sectionImage, sectionLibrary } from "@/data/section-library";
import { defaultTheme, products } from "@/data/storefront";
import { isLocalImage } from "@/lib/local-image";
import { boundedNumber, choice, hasUniqueIds, isRecord, readScalars } from "@/lib/theme-schema";
import { normalizeHex } from "@/lib/theme-values";
import { alignmentOptions, loadingStyles, themeFonts, type NavigationItem, type ThemeConfig } from "@/types/theme";
import { animationEasings, animationTypes, carouselDirections, carouselTransitions, imageFits, imagePositions, imageRatios, type CarouselOptions, type ProductCardStyle, type SectionAnimation, type SectionImage, type SectionKind, type SectionLayout, type StoreSection } from "@/types/store-section";

export const themeStorageKey = "qubegrid.theme.v2";
const legacyKey = "qubegrid.theme.v1";
const catalogIds = new Set(products.map(product => product.id));

function readProductIds(value: unknown, defaults: string[]) {
  return Array.isArray(value)
    ? [...new Set(value.filter((id): id is string => typeof id === "string" && catalogIds.has(id)))]
    : defaults;
}

function readCardStyle(value: unknown): ProductCardStyle {
  if (!isRecord(value)) return defaultCardStyle;
  return {
    ...readScalars(value, defaultCardStyle),
    radius: boundedNumber(value.radius, defaultCardStyle.radius, 0, 40),
    ratio: choice(value.ratio, ["Portrait", "Square", "Landscape"], defaultCardStyle.ratio),
    hover: choice(value.hover, ["Lift", "Zoom", "None"], defaultCardStyle.hover),
    shadow: choice(value.shadow, ["None", "Soft", "Strong"], defaultCardStyle.shadow),
    columns: Math.round(boundedNumber(value.columns, defaultCardStyle.columns, 2, 6)),
    gap: boundedNumber(value.gap, defaultCardStyle.gap, 4, 36),
  };
}

function readLinks(value: unknown, fallback: NavigationItem[]) {
  if (!Array.isArray(value)) return fallback;
  const links = value.flatMap(item => isRecord(item) && typeof item.id === "string" && typeof item.label === "string" && typeof item.url === "string"
    ? [{ id: item.id, label: item.label, url: item.url }] : []);
  return links.length === value.length && hasUniqueIds(links) ? links : fallback;
}

function readLayout(value: unknown): SectionLayout {
  if (!isRecord(value)) return defaultSectionLayout;
  return {
    padding: boundedNumber(value.padding, 0, 0, 96),
    width: choice(value.width, ["Theme", "Narrow", "Wide", "Full"], "Theme"),
    align: choice(value.align, ["Left", "Center", "Right"], "Left"),
    background: color(value.background, ""),
    color: color(value.color, ""),
    radius: boundedNumber(value.radius, 0, 0, 48),
  };
}

function color(value: unknown, fallback: string) {
  return typeof value === "string" ? normalizeHex(value) ?? fallback : fallback;
}

function readImage(value: unknown, fallback = sectionImage()): SectionImage {
  if (!isRecord(value)) return fallback;
  const appearance = isRecord(value.appearance) ? value.appearance : {};
  return {
    ...readScalars(value, fallback),
    upload: isLocalImage(value.upload) ? value.upload : null,
    appearance: {
      ...readScalars(appearance, fallback.appearance),
      fit: choice(appearance.fit, imageFits, fallback.appearance.fit),
      position: choice(appearance.position, imagePositions, fallback.appearance.position),
      ratio: choice(appearance.ratio, imageRatios, fallback.appearance.ratio),
      radius: boundedNumber(appearance.radius, fallback.appearance.radius, 0, 64),
      overlay: color(appearance.overlay, fallback.appearance.overlay),
      opacity: boundedNumber(appearance.opacity, fallback.appearance.opacity, 0, 100),
    },
  };
}

function readItems<T extends { id: string }>(value: unknown, defaults: T[], read: (entry: Record<string, unknown>, id: string) => T) {
  if (!Array.isArray(value)) return defaults;
  const items = value.flatMap(entry => isRecord(entry) && typeof entry.id === "string" ? [read(entry, entry.id)] : []);
  return hasUniqueIds(items) ? items : defaults;
}

function readAnimation(value: unknown): SectionAnimation {
  if (!isRecord(value)) return defaultAnimation;
  return {
    ...readScalars(value, defaultAnimation),
    type: choice(value.type, animationTypes, defaultAnimation.type),
    easing: choice(value.easing, animationEasings, defaultAnimation.easing),
    delay: boundedNumber(value.delay, defaultAnimation.delay, 0, 2000),
    duration: boundedNumber(value.duration, defaultAnimation.duration, 100, 2000),
  };
}

function readPlayback(value: unknown): CarouselOptions {
  if (!isRecord(value)) return defaultPlayback;
  const settings = readScalars(value, defaultPlayback);
  return {
    ...settings,
    arrows: settings.arrows || !settings.dots,
    interval: boundedNumber(value.interval, defaultPlayback.interval, 2, 15),
    transition: choice(value.transition, carouselTransitions, defaultPlayback.transition),
    direction: choice(value.direction, carouselDirections, defaultPlayback.direction),
    easing: choice(value.easing, animationEasings, defaultPlayback.easing),
    duration: boundedNumber(value.duration, defaultPlayback.duration, 100, 1500),
    gap: boundedNumber(value.gap, defaultPlayback.gap, 0, 36),
    mobileItems: Math.round(boundedNumber(value.mobileItems, defaultPlayback.mobileItems, 1, 2)),
    tabletItems: Math.round(boundedNumber(value.tabletItems, defaultPlayback.tabletItems, 1, 4)),
  };
}

function readSection(value: unknown): StoreSection | null {
  if (!isRecord(value) || typeof value.id !== "string" || !/^[a-z][a-z0-9-]{0,120}$/.test(value.id)) return null;
  if (value.id === "storefront-home" || value.id === "about" || !isRecord(value.config)) return null;
  if (typeof value.type !== "string" || !Object.hasOwn(sectionLibrary, value.type)) return null;
  const section = createSection(value.type as SectionKind, value.id);
  const common = { enabled: value.enabled !== false, layout: readLayout(value.layout), animation: readAnimation(value.animation) };
  const config = value.config;

  if (section.type === "hero") {
    return { ...section, ...common, config: {
      ...readScalars(config, section.config),
      placement: choice(config.placement, ["Left", "Right", "Above", "Below"], section.config.placement),
      media: readImage(config.media ?? { url: config.image, upload: config.imageUpload }, section.config.media),
    } };
  }

  switch (section.type) {
    case "products": {
      const selectedIds = readProductIds(config.selectedIds, section.config.selectedIds);
      return { ...section, ...common, config: {
        ...readScalars(config, section.config), selectedIds,
        card: readCardStyle(config.card),
        count: Math.round(boundedNumber(config.count, section.config.count, 1, products.length)),
      } };
    }
    case "slideshow": return { ...section, ...common, config: {
      ...readScalars(config, section.config),
      presentation: choice(config.presentation, ["Split", "Editorial"], "Split"),
      playback: readPlayback(config.playback),
      slides: readItems(config.slides, section.config.slides, (entry, id) => ({
        ...readScalars(entry, { id, eyebrow: "", title: "", description: "", button: "", buttonUrl: "" }),
        id, image: readImage(entry.image),
      })),
    } };
    case "productCarousel": {
      return { ...section, ...common, config: {
        ...readScalars(config, section.config),
        selectedIds: readProductIds(config.selectedIds, section.config.selectedIds),
        card: readCardStyle(config.card),
        count: Math.round(boundedNumber(config.count, section.config.count, 1, products.length)),
        perView: Math.round(boundedNumber(config.perView, section.config.perView, 1, 3)),
        playback: readPlayback(config.playback),
      } };
    }
    case "gallery":
      return { ...section, ...common, config: {
        ...readScalars(config, section.config),
        presentation: choice(config.presentation, ["Gallery", "Categories", "Social", "Brands"], "Gallery"),
        playback: readPlayback(config.playback),
        columns: Math.round(boundedNumber(config.columns, 3, 1, 4)),
        images: readItems(config.images, section.config.images, (entry, id) => ({
          ...readScalars(entry, { caption: "", url: "" }), id, image: readImage(entry.image),
        })),
      } };
    case "imageText": return { ...section, ...common, config: {
      ...readScalars(config, section.config), media: readImage(config.media, section.config.media),
      placement: choice(config.placement, ["Left", "Right"], "Left"),
    } };
    case "richText": return { ...section, ...common, config: {
      ...readScalars(config, section.config), format: choice(config.format, ["Paragraphs", "Bullets"], "Paragraphs"),
    } };
    case "testimonials": return { ...section, ...common, config: {
      ...readScalars(config, section.config),
      entries: readItems(config.entries, section.config.entries, (entry, id) => ({
        ...readScalars(entry, { id, name: "", role: "", quote: "" }), id,
      })),
    } };
    case "faq": return { ...section, ...common, config: {
      ...readScalars(config, section.config),
      entries: readItems(config.entries, section.config.entries, (entry, id) => ({
        ...readScalars(entry, { id, question: "", answer: "" }), id,
      })),
    } };
    case "spacer": return { ...section, ...common, config: {
      ...readScalars(config, section.config), height: boundedNumber(config.height, 44, 0, 160),
      lineColor: color(config.lineColor, section.config.lineColor),
    } };
    case "newsletter": return { ...section, ...common, config: readScalars(config, section.config) };
    case "promotion": return { ...section, ...common, config: readScalars(config, section.config) };
  }
}

function readTheme(value: unknown, legacy: boolean): ThemeConfig | null {
  if (!isRecord(value) || !isRecord(value.general) || !isRecord(value.header) || !isRecord(value.footer)) return null;
  const { general, header, footer } = value;
  let sections = value.sections;
  if (legacy) {
    if (!isRecord(value.hero) || !isRecord(value.products)) return null;
    const order = Array.isArray(value.sectionOrder) && value.sectionOrder[0] === "products" ? ["products", "hero"] : ["hero", "products"];
    sections = order.map(type => {
      const config = type === "hero" ? value.hero : value.products;
      return { id: type === "hero" ? "collection" : "featured", type, enabled: isRecord(config) ? config.enabled : true, config };
    });
  }
  if (!Array.isArray(sections)) return null;
  const parsedSections = sections.map(readSection);
  if (parsedSections.some(section => !section) || !hasUniqueIds(parsedSections.filter(section => section !== null))) return null;

  return {
    general: {
      ...readScalars(general, defaultTheme.general),
      primary: color(general.primary, defaultTheme.general.primary),
      secondary: color(general.secondary, defaultTheme.general.secondary),
      accent: color(general.accent, defaultTheme.general.accent),
      background: color(general.background, ""),
      text: color(general.text, ""),
      fontSize: boundedNumber(general.fontSize, 16, 12, 24),
      fontWeight: [300, 400, 500, 600, 700].find(weight => weight === general.fontWeight) ?? 400,
      buttonStyle: choice(general.buttonStyle, ["Filled", "Outline", "Soft"], "Filled"),
      buttonRadius: boundedNumber(general.buttonRadius, 4, 0, 40),
      sectionSpacing: boundedNumber(general.sectionSpacing, 0, 0, 96),
      width: choice(general.width, ["Narrow", "Wide", "Full"], "Full"),
      loading: {
        ...readScalars(general.loading, defaultTheme.general.loading),
        style: choice(isRecord(general.loading) ? general.loading.style : undefined, loadingStyles, "None"),
        color: color(isRecord(general.loading) ? general.loading.color : undefined, defaultTheme.general.loading.color),
      },
      font: choice(general.font, themeFonts, defaultTheme.general.font),
    },
    header: {
      ...readScalars(header, defaultTheme.header),
      logoUpload: isLocalImage(header.logoUpload) ? header.logoUpload : null,
      navigation: readLinks(header.navigation, defaultTheme.header.navigation),
      logoWidth: boundedNumber(header.logoWidth, 144, 40, 260),
      logoAlignment: choice(header.logoAlignment, alignmentOptions, "Left"),
      height: boundedNumber(header.height, 57, 40, 140),
      spacing: boundedNumber(header.spacing, 6, 0, 40),
      background: color(header.background, ""),
      text: color(header.text, ""),
      announcementBackground: color(header.announcementBackground, ""),
      announcementText: color(header.announcementText, ""),
    },
    footer: {
      ...readScalars(footer, defaultTheme.footer),
      socials: readLinks(footer.socials, defaultTheme.footer.socials.map(item => {
        const url = isRecord(footer.socials) ? footer.socials[item.label] : undefined;
        return typeof url === "string" ? { ...item, url } : item;
      })),
      links: readLinks(footer.links, []),
      logoUpload: isLocalImage(footer.logoUpload) ? footer.logoUpload : null,
      background: color(footer.background, ""),
      text: color(footer.text, ""),
      layout: choice(footer.layout, ["Columns", "Stacked"], "Columns"),
      columns: Math.round(boundedNumber(footer.columns, 2, 1, 4)),
    },
    sections: parsedSections.filter(section => section !== null),
  };
}

export function loadSavedTheme(): ThemeConfig {
  for (const key of [themeStorageKey, legacyKey]) {
    try {
      const stored = window.localStorage.getItem(key);
      const theme = stored ? readTheme(JSON.parse(stored), key === legacyKey) : null;
      if (theme) return theme;
    } catch {
      // Storage may be unavailable or invalid. Try the older snapshot before using defaults.
    }
  }
  return defaultTheme;
}

export function persistTheme(serializedTheme: string) {
  window.localStorage.setItem(themeStorageKey, serializedTheme);
}

