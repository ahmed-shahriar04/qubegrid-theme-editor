import Image from "next/image";
import { Eye, Heart } from "lucide-react";
import { useProductActions } from "./product-interactions";
import { ProductPrice } from "./product-price";
import type { CSSProperties } from "react";
import type { Product } from "@/types/theme";
import type { ProductCardStyle, ProductConfig } from "@/types/store-section";

export function ProductCard({ product, showPrice, appearance }: { product: Product; showPrice: boolean; appearance: ProductCardStyle }) {
  const { openProduct, isSaved, toggleSaved } = useProductActions();
  return (
    <article className="store-product" data-ratio={appearance.ratio} data-hover={appearance.hover}
      data-shadow={appearance.shadow} style={{ "--card-radius": `${appearance.radius}px` } as CSSProperties}>
      <div className="store-product-media">
        <button type="button" className="store-product-image" aria-label={`View ${product.name}`} onClick={event => openProduct(product, event.currentTarget)}>
          <Image src={product.image} alt="" fill sizes="(max-width: 800px) 46vw, 26vw" />
          {appearance.secondary && <Image className="store-product-secondary" src={product.secondaryImage} alt="" fill sizes="(max-width: 800px) 46vw, 26vw" />}
        </button>
        {appearance.badges && product.badge && <span className="store-product-badge">{product.badge}</span>}
        <div className="store-product-actions">
          {appearance.quickView && <button type="button" aria-label={`Quick view ${product.name}`} onClick={event => openProduct(product, event.currentTarget)}><Eye size={16} /></button>}
          {appearance.wishlist && <button type="button" aria-label={`Save ${product.name} to wishlist`} aria-pressed={isSaved(product.id)}
            onClick={() => toggleSaved(product.id)}><Heart size={16} fill={isSaved(product.id) ? "currentColor" : "none"} /></button>}
        </div>
      </div>
      <h3><button type="button" onClick={event => openProduct(product, event.currentTarget)}>{product.name}</button></h3>
      {showPrice && <ProductPrice product={product} />}
      {product.colors.length > 0 && <div className="store-card-swatches" aria-label="Available colors">
        {product.colors.map(color => <span key={color.name} className="store-swatch" role="img" aria-label={color.name} title={color.name}
          style={{ "--swatch": color.hex } as CSSProperties} />)}
      </div>}
    </article>
  );
}

export function FeaturedProducts({ settings, products }: { settings: ProductConfig; products: Product[] }) {
  return (
    <section className="store-products">
      <div className="store-products-heading">
        <h2>{settings.title}</h2>
        <p>{settings.description}</p>
      </div>
      {products.length === 0 ? <p className="store-empty-products">No featured products selected.</p> : (
        <div className="store-product-grid" data-stagger style={{
          "--product-columns": settings.card.columns,
          "--product-columns-tablet": Math.min(settings.card.columns, 3),
          "--product-gap": `${settings.card.gap}px`,
        } as CSSProperties}>
          {products.map(product => <ProductCard key={product.id} product={product} showPrice={settings.showPrices} appearance={settings.card} />)}
        </div>
      )}
    </section>
  );
}

