import type { LocalImage, alignmentOptions, widthOptions } from "./theme";

export const imageFits = ["Cover", "Contain"] as const;
export const imagePositions = ["Center", "Upper third", "Upper right", "Top", "Bottom", "Left", "Right"] as const;
export const imageRatios = ["Auto", "Square", "Landscape", "Portrait"] as const;

export interface ImageAppearance {
  alt: string;
  fit: (typeof imageFits)[number];
  position: (typeof imagePositions)[number];
  ratio: (typeof imageRatios)[number];
  radius: number;
  overlay: string;
  opacity: number;
}

export interface SectionImage {
  url: string;
  upload: LocalImage | null;
  appearance: ImageAppearance;
}

export interface HeroConfig {
  eyebrow: string;
  title: string;
  description: string;
  button: string;
  buttonUrl: string;
  media: SectionImage;
  showImage: boolean;
  placement: "Left" | "Right" | "Above" | "Below";
}

export interface ProductConfig {
  title: string;
  description: string;
  showPrices: boolean;
  count: number;
  selectedIds: string[];
  card: ProductCardStyle;
}

export interface ProductCardStyle {
  radius: number;
  ratio: "Portrait" | "Square" | "Landscape";
  hover: "Lift" | "Zoom" | "None";
  shadow: "None" | "Soft" | "Strong";
  secondary: boolean;
  badges: boolean;
  quickView: boolean;
  wishlist: boolean;
  columns: number;
  gap: number;
}

export interface SectionLayout {
  padding: number;
  width: (typeof widthOptions)[number];
  align: (typeof alignmentOptions)[number];
  background: string;
  color: string;
  radius: number;
}

export interface SectionCopy { title: string; description: string }
export interface SectionAction { button: string; buttonUrl: string }
export interface GalleryEntry { id: string; image: SectionImage; caption: string; url: string }
export type GalleryPresentation = "Gallery" | "Categories" | "Social" | "Brands";
export interface TestimonialEntry { id: string; quote: string; name: string; role: string }
export interface FaqEntry { id: string; question: string; answer: string }

export const animationTypes = ["None", "Fade In", "Slide Up", "Slide Down", "Slide Left", "Slide Right", "Zoom In", "Staggered"] as const;
export const animationEasings = ["Ease out", "Ease in", "Ease in out", "Linear"] as const;

export interface SectionAnimation {
  enabled: boolean;
  type: (typeof animationTypes)[number];
  duration: number;
  delay: number;
  easing: (typeof animationEasings)[number];
  reveal: boolean;
}

export const carouselTransitions = ["Slide", "Fade", "Crossfade", "Zoom"] as const;
export const carouselDirections = ["Right to left", "Left to right"] as const;

export interface CarouselOptions {
  transition: (typeof carouselTransitions)[number];
  direction: (typeof carouselDirections)[number];
  duration: number;
  easing: (typeof animationEasings)[number];
  pauseOnHover: boolean;
  pauseOnFocus: boolean;
  gap: number;
  mobileItems: number;
  tabletItems: number;
  interval: number;
  autoplay: boolean;
  loop: boolean;
  arrows: boolean;
  dots: boolean;
}

export interface Slide extends SectionCopy, SectionAction {
  id: string;
  image: SectionImage;
  eyebrow: string;
}

export interface SectionConfigs {
  hero: HeroConfig;
  products: ProductConfig;
  slideshow: SectionCopy & { slides: Slide[]; playback: CarouselOptions; presentation: "Split" | "Editorial" };
  productCarousel: ProductConfig & { perView: number; playback: CarouselOptions };
  gallery: SectionCopy & { images: GalleryEntry[]; columns: number; presentation: GalleryPresentation; playback: CarouselOptions };
  imageText: SectionCopy & SectionAction & { media: SectionImage; placement: "Left" | "Right" };
  richText: SectionCopy & SectionAction & { body: string; format: "Paragraphs" | "Bullets" };
  promotion: SectionCopy & SectionAction & { eyebrow: string };
  testimonials: SectionCopy & { entries: TestimonialEntry[] };
  faq: SectionCopy & { entries: FaqEntry[] };
  newsletter: SectionCopy & { button: string; placeholder: string; success: string };
  spacer: { title: string; height: number; divider: boolean; lineColor: string };
}

export type SectionKind = keyof SectionConfigs;

export type StoreSection<T extends SectionKind = SectionKind> = {
  [K in T]: {
    id: string;
    type: K;
    enabled: boolean;
    config: SectionConfigs[K];
    layout: SectionLayout;
    animation?: SectionAnimation;
  };
}[T];

