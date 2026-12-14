import { pickProducts } from "@/data/products";
import type { StoreSection } from "@/types/store-section";
import { SectionHeading, StoreAction } from "./additional-sections";
import { Carousel } from "./carousel";
import { ProductCard } from "./featured-products";
import { StorefrontImage } from "./storefront-image";

export function Slideshow({ sectionId, settings, anchors }: { sectionId: string; settings: StoreSection<"slideshow">["config"]; anchors: readonly string[] }) {
  return (
    <section className="builder-content builder-slideshow" data-presentation={settings.presentation}>
      {settings.presentation !== "Editorial" && <SectionHeading copy={settings} />}
      <Carousel sectionId={sectionId} label={settings.title || "Slideshow"} items={settings.slides} settings={settings.playback} render={slide => (
        <div className="builder-slide">
          <StorefrontImage image={slide.image} sizes={settings.presentation === "Editorial" ? "100vw" : undefined}
            eager={settings.presentation === "Editorial"} />
          <div className="builder-slide-copy">
            {slide.eyebrow.trim() && <p className="builder-kicker">{slide.eyebrow}</p>}
            <SectionHeading copy={slide} />
            <StoreAction action={slide} anchors={anchors} />
          </div>
        </div>
      )} />
    </section>
  );
}

export function ProductCarousel({ sectionId, settings }: { sectionId: string; settings: StoreSection<"productCarousel">["config"] }) {
  const selected = pickProducts(settings.selectedIds, settings.count);
  return (
    <section className="builder-content">
      <SectionHeading copy={settings} />
      <Carousel sectionId={sectionId} label={settings.title || "Product carousel"} items={selected} settings={settings.playback}
        perView={settings.perView} itemGap={settings.card.gap}
        render={product => <ProductCard product={product} showPrice={settings.showPrices} appearance={settings.card} />} />
    </section>
  );
}

