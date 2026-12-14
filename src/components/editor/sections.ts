import { Image, LayoutTemplate, PanelBottom, Settings2, ShoppingBag } from "lucide-react";
import type { Section } from "@/types/theme";

export const sections = {
  general: { label: "General", icon: Settings2, description: "Store identity, colors, and typography." },
  header: { label: "Header", icon: LayoutTemplate, description: "Announcement bar and store navigation." },
  hero: { label: "Hero Section", icon: Image, description: "The introduction to your storefront." },
  products: { label: "Featured Products", icon: ShoppingBag, description: "The selection shown on your homepage." },
  footer: { label: "Footer", icon: PanelBottom, description: "Brand and copyright information." },
} satisfies Record<Section, { label: string; icon: typeof Settings2; description: string }>;

export const sectionOrder: Section[] = ["general", "header", "hero", "products", "footer"];

