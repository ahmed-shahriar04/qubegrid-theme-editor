import type { Product } from "@/types/theme";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function ProductPrice({ product }: { product: Product }) {
  return <p className="store-product-price">
    {product.previousPrice && <del><span className="sr-only">Previous price </span>{currency.format(product.previousPrice)}</del>}
    <span><span className="sr-only">Current price </span>{currency.format(product.price)}</span>
  </p>;
}
