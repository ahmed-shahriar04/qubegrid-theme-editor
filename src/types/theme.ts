import type { StoreSection } from "./store-section";

export const themeFonts = ["Inter", "Arial", "Georgia"] as const;
export type ThemeFont = (typeof themeFonts)[number];
export const loadingStyles = ["None", "Spinner", "Brand logo", "Progress indicator", "Pulse", "Skeleton preview"] as const;
export const widthOptions = ["Theme", "Narrow", "Wide", "Full"] as const;
export const alignmentOptions = ["Left", "Center", "Right"] as const;

export interface LocalImage {
  name: string;
  dataUrl: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  url: string;
}

export interface ThemeConfig {
  general: {
    name: string; description: string; tagline: string; primary: string; secondary: string; accent: string;
    background: string; text: string; font: ThemeFont; fontSize: number; fontWeight: number;
    buttonStyle: "Filled" | "Outline" | "Soft"; buttonRadius: number; sectionSpacing: number;
    width: "Narrow" | "Wide" | "Full"; faviconUrl: string; smoothScroll: boolean;
    loading: { style: (typeof loadingStyles)[number]; color: string; label: string };
  };
  header: {
    logoUrl: string; logoUpload: LocalImage | null; logoWidth: number; logoAlignment: "Left" | "Center" | "Right";
    showAnnouncement: boolean; announcement: string; announcementBackground: string; announcementText: string;
    announcementMotion: boolean; navigation: NavigationItem[]; background: string; text: string;
    height: number; spacing: number; sticky: boolean;
  };
  footer: {
    description: string; copyright: string; socials: NavigationItem[]; links: NavigationItem[];
    logoUrl: string; logoUpload: LocalImage | null; email: string; phone: string; address: string;
    background: string; text: string; layout: "Columns" | "Stacked"; columns: number; backToTop: boolean;
  };
  sections: StoreSection[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  imageAlt: string;
}

export type FixedSection = Exclude<keyof ThemeConfig, "sections">;
export type Section = FixedSection | "hero" | "products";
export type PreviewMode = "desktop" | "mobile";

