import { ArrowUpRight } from "lucide-react";
import { storefrontLink } from "@/lib/storefront-links";
import type { HeroConfig } from "@/types/store-section";
import { StorefrontImage } from "./storefront-image";

const heroFallback = {
  url: "/storefront/collection.webp",
  alt: "Model in a beige trench coat beside sunlit stone architecture",
};

export function StorefrontHero({ hero, anchors }: { hero: HeroConfig; anchors: readonly string[] }) {
  const link = storefrontLink(hero.buttonUrl, anchors);

  return (
    <section className="store-hero" data-placement={hero.showImage ? hero.placement : "None"}>
      <div className="store-hero-copy">
        {hero.eyebrow.trim() && <p className="store-eyebrow">{hero.eyebrow}</p>}
        {hero.title.trim() && <h2>{hero.title}</h2>}
        {hero.description.trim() && <p className="store-hero-description">{hero.description}</p>}
        {hero.button.trim() && (
          link
            ? <a {...link} className="store-cta">{hero.button}<ArrowUpRight size={14} aria-hidden="true" /></a>
            : <p className="store-cta-unavailable">{hero.button}</p>
        )}
      </div>
      {hero.showImage && <StorefrontImage image={hero.media} fallback={heroFallback} className="store-hero-media" />}
    </section>
  );
}

