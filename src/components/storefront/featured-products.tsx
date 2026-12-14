import Image from "next/image";
import type { Product } from "@/types/theme";
import type { ProductConfig } from "@/types/store-section";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function ProductCard({ product, showPrice }: { product: Product; showPrice: boolean }) {
  return (
    <article className="store-product">
      <div className="store-product-image">
        <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 800px) 46vw, 26vw" />
      </div>
      <h3>{product.name}</h3>
      {showPrice && <p>{currency.format(product.price)}</p>}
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
        <div className="store-product-grid" data-stagger>
          {products.map(product => <ProductCard key={product.id} product={product} showPrice={settings.showPrices} />)}
        </div>
      )}
    </section>
  );
}

