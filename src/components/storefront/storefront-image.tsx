import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { imageUrl } from "@/lib/theme-values";
import type { SectionImage } from "@/types/store-section";

const ratios = { Auto: undefined, Square: "1", Landscape: "16 / 9", Portrait: "3 / 4" };
const positions = { Center: "center", "Upper third": "50% 30%", "Upper right": "right top", Top: "top", Bottom: "bottom", Left: "left", Right: "right" };

export function StorefrontImage({ image, fallback, className = "", sizes = "(max-width: 800px) 95vw, 40vw", eager = false }: {
  image: SectionImage; fallback?: { url: string; alt: string }; className?: string; sizes?: string; eager?: boolean;
}) {
  const [failed, setFailed] = useState<string>();
  const requested = image.upload?.dataUrl ?? imageUrl(image.url);
  const source = requested && requested !== failed ? requested : fallback?.url;
  const isFallback = Boolean(fallback && source === fallback.url && source !== requested);
  const { appearance } = image;
  const style: CSSProperties = {
    aspectRatio: ratios[appearance.ratio],
    borderRadius: appearance.radius || undefined,
  };

  return (
    <div className={`builder-media ${className}`} style={style}>
      {source && source !== failed ? <Image key={source.startsWith("/") ? "bundled" : "custom"}
        src={source} alt={isFallback ? fallback?.alt ?? "" : appearance.alt} fill
        sizes={sizes} loading={eager ? "eager" : undefined}
        unoptimized={!source.startsWith("/storefront/")} referrerPolicy="no-referrer"
        style={{ objectFit: appearance.fit === "Contain" ? "contain" : "cover", objectPosition: positions[appearance.position] }}
        onError={() => setFailed(source)} />
        : <span className="builder-image-empty"><ImageOff size={18} aria-hidden="true" /> Image unavailable</span>}
      {source && source !== failed && appearance.opacity > 0 && <span className="builder-image-overlay" aria-hidden="true"
        style={{ backgroundColor: appearance.overlay, opacity: appearance.opacity / 100 }} />}
    </div>
  );
}

