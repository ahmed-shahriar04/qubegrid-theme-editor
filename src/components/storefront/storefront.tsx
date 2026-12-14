import type { CSSProperties } from "react";
import { defaultTheme, products } from "@/data/storefront";
import { readableInk, storefrontColors } from "@/lib/storefront-colors";
import { newTabDescription } from "@/lib/storefront-links";

import { useThemeEditor } from "@/state/theme-editor-state";
import type { StoreSection } from "@/types/store-section";
import type { ThemeFont } from "@/types/theme";
import { AnimatedSection } from "./animated-section";
import { ProductCarousel, Slideshow } from "./carousel-sections";
import { AdditionalSection } from "./additional-sections";
import { FeaturedProducts } from "./featured-products";
import { StorefrontFooter } from "./storefront-footer";
import { StorefrontHeader } from "./storefront-header";
import { StorefrontHero } from "./storefront-hero";

const fonts: Record<ThemeFont, string> = {
  Inter: '"Inter Variable", Inter, system-ui, sans-serif',
  Arial: "Arial, Helvetica, sans-serif",
  Georgia: 'Georgia, "Times New Roman", serif',
};

const widths = { Narrow: "680px", Wide: "1080px", Full: "100%" };

function SectionContent({ section, anchors }: { section: StoreSection; anchors: string[] }) {
  switch (section.type) {
    case "hero": return <StorefrontHero hero={section.config} anchors={anchors} />;
    case "products": return <FeaturedProducts settings={section.config}
      products={products.filter(product => section.config.selectedIds.includes(product.id)).slice(0, section.config.count)} />;
    case "slideshow": return <Slideshow settings={section.config} anchors={anchors} />;
    case "productCarousel": return <ProductCarousel settings={section.config} />;
    default: return <AdditionalSection section={section} anchors={anchors} />;
  }
}

export function Storefront() {
  const { theme: { general, header, footer, sections } } = useThemeEditor();
  const name = general.name.trim() || defaultTheme.general.name;
  const visible = sections.filter(section => section.enabled);
  const surface = general.background || general.secondary;
  const ink = general.text || general.primary;
  const style = {
    ...storefrontColors(general.primary, surface, ink),
    "--store-secondary": general.secondary,
    "--store-secondary-ink": readableInk(general.secondary, ink),
    "--store-accent": general.accent,
    "--store-base-font": `${general.fontSize}px`,
    "--store-scale": general.fontSize / 16,
    "--store-font-weight": general.fontWeight,
    "--store-button-radius": `${general.buttonRadius}px`,
    "--store-width": widths[general.width],
    "--store-section-gap": `${general.sectionSpacing}px`,
    "--store-font": fonts[general.font],
    "--store-display-font": general.font === "Inter" ? fonts.Georgia : fonts[general.font],
  } as CSSProperties;
  const anchors = ["#storefront-home", "#about", ...visible.map(section => `#${section.id}`)];

  return (
    <article id="storefront-home" className="storefront" data-button-style={general.buttonStyle} data-smooth={general.smoothScroll} aria-label={`${name} storefront`}
      aria-describedby={general.description.trim() ? "storefront-description" : undefined} style={style}>
      {general.description.trim() && <p id="storefront-description" className="sr-only">{general.description}</p>}
      <span id={newTabDescription} className="sr-only">Opens in a new tab.</span>
      <StorefrontHeader header={header} name={name} description={general.description} tagline={general.tagline} anchors={anchors} primary={general.primary} surface={surface} />
      {visible.map(section => {
        const defaultBackground = section.type === "hero" || section.type === "slideshow"
          ? "#F5EFE6"
          : section.type === "promotion" || section.type === "newsletter" ? general.secondary : surface;
        return <AnimatedSection section={section} key={section.id}
          style={{
            "--section-background": section.layout.background || undefined,
            "--section-color": section.layout.background || section.layout.color
              ? readableInk(section.layout.background || defaultBackground, section.layout.color || ink) : undefined,
            "--section-width": section.layout.width === "Theme" ? undefined : widths[section.layout.width],
            padding: section.layout.padding ? `min(${section.layout.padding}px, 10cqw)` : undefined,
            borderRadius: section.layout.radius || undefined,
          } as CSSProperties}>
          <SectionContent section={section} anchors={anchors} />
        </AnimatedSection>;
      })}
      <StorefrontFooter footer={footer} name={name} anchors={anchors} defaultInk={ink} />
    </article>
  );
}

