import Image from "next/image";
import { Heart, Minus, Plus, X } from "lucide-react";
import { createContext, useContext, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Product } from "@/types/theme";
import { ProductPrice } from "./product-price";

interface ProductActions {
  openProduct: (product: Product, opener: HTMLElement) => void;
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
}

const ProductContext = createContext<ProductActions | null>(null);

export function useProductActions() {
  const context = useContext(ProductContext);
  if (!context) throw new Error("Product actions require ProductInteractions.");
  return context;
}

export function ProductInteractions({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  const [product, setProduct] = useState<Product | null>(null);
  const opener = useRef<HTMLElement>(null);
  const actions: ProductActions = {
    openProduct(item, trigger) {
      opener.current = trigger;
      setProduct(item);
    },
    isSaved: id => saved.has(id),
    toggleSaved(id) {
      setSaved(current => {
        const next = new Set(current);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    },
  };

  return <ProductContext.Provider value={actions}>
    {children}
    {product && <QuickView key={product.id} product={product} onClose={() => {
      setProduct(null);
      opener.current?.focus({ preventScroll: true });
    }} />}
  </ProductContext.Provider>;
}

function QuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { isSaved, toggleSaved } = useProductActions();
  const [image, setImage] = useState(0);
  const [color, setColor] = useState(product.colors[0]?.name);
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const images = [{ src: product.image, alt: product.imageAlt }, ...product.gallery.filter(photo => photo.src !== product.image)];
  const current = images[image];

  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
  }, []);

  return <dialog ref={dialog} className="store-quick-view" aria-labelledby={titleId} onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
    <div className="store-quick-view-layout">
      <button className="store-detail-close" type="button" aria-label="Close product details" onClick={() => dialog.current?.close()}><X size={20} /></button>
      <div className="store-detail-gallery">
        <div className="store-detail-image">
          <Image src={current.src} alt={current.alt} fill sizes="(max-width: 640px) 90vw, 42vw" />
        </div>
        {images.length > 1 && <div className="store-detail-thumbnails" role="group" aria-label="Product photos">
          {images.map(({ src }, index) => (
            <button key={src} type="button" aria-label={`Show photo ${index + 1}`} aria-pressed={index === image} onClick={() => setImage(index)}>
              <Image src={src} alt="" width={56} height={64} />
            </button>
          ))}
        </div>}
      </div>
      <div className="store-detail-copy">
        <p className="builder-kicker">{product.category}</p>
        <h2 id={titleId}>{product.name}</h2>
        <ProductPrice product={product} />
        <p>{product.description}</p>
        {product.colors.length > 0 && <fieldset className="store-detail-options">
          <legend>Color · {color}</legend>
          {product.colors.map(option => (
            <button key={option.name} type="button" className="store-swatch" aria-label={option.name} aria-pressed={color === option.name}
              style={{ "--swatch": option.hex } as CSSProperties} onClick={() => setColor(option.name)} />
          ))}
        </fieldset>}
        {product.sizes.length > 0 && <fieldset className="store-detail-options">
          <legend>Size</legend>
          {product.sizes.map(option => (
            <button key={option} type="button" aria-pressed={size === option} onClick={() => setSize(option)}>{option}</button>
          ))}
        </fieldset>}
        <fieldset className="store-detail-options">
          <legend>Quantity</legend>
          <button type="button" disabled={quantity === 1} aria-label="Decrease quantity" onClick={() => setQuantity(value => value - 1)}><Minus size={16} /></button>
          <output aria-label="Quantity">{quantity}</output>
          <button type="button" disabled={quantity === 99} aria-label="Increase quantity" onClick={() => setQuantity(value => value + 1)}><Plus size={16} /></button>
        </fieldset>
        <button type="button" className="store-detail-wishlist" aria-pressed={isSaved(product.id)} onClick={() => toggleSaved(product.id)}>
          <Heart size={17} fill={isSaved(product.id) ? "currentColor" : "none"} /> Save to wishlist
        </button>
      </div>
    </div>
  </dialog>;
}
