import type { Product, ProductCategory, ProductColor } from "@/types/theme";

const apparel = ["XS", "S", "M", "L", "XL"];
const shoes = ["36", "37", "38", "39", "40", "41", "42", "43"];
const oneSize = ["One size"];
const color = (name: string, hex: string): ProductColor => ({ name, hex });

const bone = color("Bone", "#E5DBCA");
const sand = color("Sand", "#BAA38C");
const ink = color("Ink", "#282728");
const olive = color("Olive", "#696D53");
const espresso = color("Espresso", "#553A2C");
const navy = color("Navy", "#384656");
const sky = color("Sky", "#A6B9CA");
const rose = color("Dusty rose", "#BB8E8A");
const wine = color("Aubergine", "#603949");

function item(
  id: string, name: string, category: ProductCategory, price: number, description: string,
  colors: ProductColor[], sizes = apparel, offer?: { previousPrice?: number; badge?: string },
): Product {
  const base = "/storefront/catalog/";
  const image = `${base}${id}.webp`;
  const secondaryImage = `${base}${id}-detail.webp`;
  return { id, name, category, price, description, colors, sizes, image, imageAlt: name,
    secondaryImage, gallery: [{ src: image, alt: name }, { src: secondaryImage, alt: `${name} detail` }], ...offer };
}

function staple(product: Product, filename: string, alt: string): Product {
  const image = `/storefront/${filename}.webp`;
  return { ...product, image, imageAlt: alt, gallery: [{ src: image, alt }, product.gallery[1]] };
}

export const products: Product[] = [
  staple(item("canvas-tote", "The Canvas Tote", "Bags", 58, "A structured canvas bag with a zip top and short handles. Room for a book, water bottle, and the rest of your daily carry.", [sand, ink], oneSize), "canvas-tote", "Stone canvas zip tote"),
  staple(item("court-sneaker", "The Court Sneaker", "Shoes", 96, "Low-profile suede sneakers with cream panels and a softly padded collar. A neutral pair made for frequent rotation.", [bone, sand], shoes, { previousPrice: 120, badge: "Sale" }), "court-sneaker", "Putty and cream suede sneakers"),
  staple(item("studio-frame", "The Studio Frame", "Accessories", 48, "A rectangular acetate frame with tinted lenses and a clean, slightly oversized profile.", [ink, espresso], oneSize), "studio-frame", "Black rectangular acetate sunglasses"),
  item("heavyweight-tee", "Heavyweight Crew Tee", "T-shirts", 38, "An ivory cotton jersey tee with substantial weight, a close rib neck, and a relaxed everyday fit.", [bone, ink, olive], apparel, { badge: "Bestseller" }),
  item("boxy-pocket-tee", "Boxy Pocket Tee", "T-shirts", 42, "A dry-touch black jersey tee with a generous body, dropped shoulders, and a single chest pocket.", [ink, bone]),
  item("poplin-office-shirt", "Poplin Office Shirt", "Shirts", 76, "Crisp light-blue poplin with a straight hem and a comfortable amount of room through the shoulders.", [sky, bone], apparel, { badge: "New" }),
  item("linen-camp-shirt", "Linen Camp Shirt", "Shirts", 72, "Breathable oatmeal linen cut with a laid-back camp collar and an easy short sleeve.", [sand, olive, bone]),
  item("washed-crew", "Washed Crew Sweatshirt", "Men’s clothing", 78, "A moss green loopback crew washed for an already-lived-in feel. Ribbed edges keep its relaxed shape.", [olive, ink]),
  item("breton-long-sleeve", "Breton Long Sleeve", "Women’s clothing", 56, "An ivory and navy striped cotton top with a clean boat neckline and a straight, layer-friendly cut.", [navy, bone]),
  item("field-jacket", "Field Canvas Jacket", "Jackets", 128, "Hardwearing olive canvas, roomy patch pockets, and a tidy collar for year-round layering.", [olive, ink], apparel, { badge: "New" }),
  item("studio-blazer", "Studio Two-Button Blazer", "Jackets", 168, "A soft-shouldered black blazer with easy tailoring, finished with a conventional two-button front.", [ink, espresso]),
  item("utility-trench", "Utility Trench Coat", "Jackets", 184, "A full-length sand cotton trench with a waist belt, generous lapel, and room for a knit underneath.", [sand, olive], apparel, { previousPrice: 215, badge: "Sale" }),
  item("denim-chore", "Indigo Chore Jacket", "Jackets", 118, "A straight-cut denim work jacket with generous front pockets and contrast stitch detailing.", [navy, ink]),
  item("pleated-wide-leg", "Pleated Wide-Leg Trouser", "Women’s clothing", 98, "A draping espresso trouser with a tailored waistband and roomy pleats through the leg.", [espresso, ink], apparel, { badge: "New" }),
  item("straight-chino", "Straight Studio Chino", "Men’s clothing", 86, "Pale stone cotton twill with a mid-rise waist and straight legs that work with loafers or trainers.", [sand, olive]),
  item("ribbed-tank", "Ribbed Scoop Tank", "Women’s clothing", 34, "An ivory cotton rib tank with a scoop neckline and a softly fitted silhouette for layering.", [bone, ink, rose]),
  item("satin-midi", "Satin Midi Slip", "Women’s clothing", 118, "Chocolate satin with a draped neckline and fluid midi hem. Easy to dress up with a simple jacket.", [espresso, wine], apparel, { badge: "New" }),
  item("fine-knit-crew", "Fine Knit Crewneck", "Men’s clothing", 94, "A heather gray fine-gauge knit with an understated crew neck and a soft, light throw-on weight.", [color("Heather", "#8E8C8B"), navy]),
  item("bias-skirt", "Bias Cut Skirt", "Women’s clothing", 93, "A black long skirt cut on the bias for natural movement, with a clean waist and narrow hem.", [ink, espresso]),
  item("woven-blouse", "Woven Button Blouse", "Shirts", 76, "A dusty rose woven blouse with a soft drape, matte buttons, and room through the sleeve.", [rose, bone]),
  item("straight-denim", "Indigo Straight Denim", "Men’s clothing", 92, "Dark indigo denim with a straight leg, five-pocket construction, and subtle contrast stitching.", [navy, ink]),
  item("crescent-bag", "Crescent Shoulder Bag", "Bags", 126, "Espresso pebbled leather with a curved shoulder strap and an easy-to-reach zipper opening.", [espresso, ink], oneSize, { badge: "New" }),
  item("day-runner", "Day Runner", "Shoes", 110, "A caramel suede and ivory trainer with a slim profile and a tonal rubber outsole.", [sand, bone], shoes),
  item("penny-loafer", "Studio Penny Loafer", "Shoes", 148, "A black leather penny loafer with an understated apron seam and a low stacked heel.", [ink, espresso], shoes, { previousPrice: 172, badge: "Sale" }),
  item("cashmere-scarf", "Brushed Cashmere Scarf", "Accessories", 68, "A deep burgundy brushed scarf with soft fringe and enough length for a relaxed wrap.", [wine, sand], oneSize),
  item("brass-belt", "Slim Brass Belt", "Accessories", 48, "A tan leather belt with a small brushed brass buckle, designed to sit neatly with denim or trousers.", [sand, espresso, ink], ["S", "M", "L"]),
  item("canvas-cap", "Six-Panel Canvas Cap", "Accessories", 36, "A dark moss six-panel cap in cotton canvas with a curved visor and a simple adjustable back.", [olive, ink, sand], oneSize),
];

export function pickProducts(ids: readonly string[], count = ids.length) {
  const catalog = new Map(products.map(product => [product.id, product]));
  return ids.flatMap(id => catalog.get(id) ?? []).slice(0, count);
}
