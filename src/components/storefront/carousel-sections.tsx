import { products } from "@/data/storefront";
import type { StoreSection } from "@/types/store-section";
import { SectionHeading, StoreAction } from "./additional-sections";
import { Carousel } from "./carousel";
import { ProductCard } from "./featured-products";
import { StorefrontImage } from "./storefront-image";

export function Slideshow({ settings, anchors }: { settings: StoreSection<"slideshow">["config"]; anchors: readonly string[] }) {
  return (
    <section className="builder-content builder-slideshow">
      <SectionHeading copy={settings} />
      <Carousel label={settings.title || "Slideshow"} items={settings.slides} settings={settings.playback} render={slide => (
        <div className="builder-slide">
          <StorefrontImage image={slide.image} />
          <div className="builder-slide-copy">
            <SectionHeading copy={slide} />
            <StoreAction action={slide} anchors={anchors} />
          </div>
        </div>
      )} />
    </section>
  );
}

export function ProductCarousel({ settings }: { settings: StoreSection<"productCarousel">["config"] }) {
  const selected = products.filter(product => settings.selectedIds.includes(product.id)).slice(0, settings.count);
  return (
    <section className="builder-content">
      <SectionHeading copy={settings} />
      <Carousel label={settings.title || "Product carousel"} items={selected} settings={settings.playback}
        perView={settings.perView} render={product => <ProductCard product={product} showPrice={settings.showPrices} />} />
    </section>
  );
}

