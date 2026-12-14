import type { SectionConfigs, SectionKind, StoreSection } from "@/types/store-section";
import { createSection, defaultPlayback, newSlide, sectionImage } from "./section-library";
import { pickProducts } from "./products";

const asset = (name: string) => `/storefront/editorial/${name}.webp`;

function seed<T extends SectionKind>(type: T, id: string, custom: Partial<SectionConfigs[T]> = {}): StoreSection {
  const section = createSection(type, id);
  return { ...section, config: { ...section.config, ...custom } } as StoreSection;
}

function category(id: string, caption: string, image: string, alt: string, url: string) {
  return { id, caption, url, image: sectionImage(image, alt) };
}

const trending = ["field-jacket", "poplin-office-shirt", "canvas-tote", "court-sneaker", "heavyweight-tee", "pleated-wide-leg", "studio-frame", "linen-camp-shirt"];
const arrivals = ["crescent-bag", "satin-midi", "utility-trench", "day-runner"];
const carried = ["crescent-bag", "canvas-tote", "studio-frame", "day-runner", "penny-loafer", "brass-belt", "cashmere-scarf", "canvas-cap"];

export function defaultStorefrontSections(): StoreSection[] {
  return [
    { ...seed("slideshow", "collection", {
      title: "Seasonal campaigns", description: "", presentation: "Editorial",
      playback: { ...defaultPlayback, autoplay: false, arrows: true, dots: true },
      slides: [
        { ...newSlide("new-season"), eyebrow: "THE SEASONAL EDIT", title: "The everyday, refined.", description: "Thoughtful layers and enduring essentials for the days in between.",
          button: "Explore new arrivals", buttonUrl: "#arrivals", image: sectionImage(asset("campaign"), "Two models in linen and olive layers beside a sunlit limestone colonnade", "Upper right") },
        { ...newSlide("slow-studio"), eyebrow: "THE STUDIO COLLECTION", title: "Take the slower route.", description: "Soft tailoring and grounded colors, made to move with you.",
          button: "Shop the collection", buttonUrl: "#featured", image: sectionImage(asset("campaign-two"), "Model in a cinnamon trench beside a warm limestone doorway", "Upper right") },
      ],
    }), animation: { enabled: false, type: "None", duration: 220, delay: 0, easing: "Ease out", reveal: false } },
    seed("gallery", "categories", {
      title: "Shop by category", description: "Find the pieces you come back to most.", presentation: "Categories", columns: 4,
      images: [
        category("clothing", "Clothing", "/storefront/catalog/utility-trench.webp", "Sand trench coat", "#featured"),
        category("bags", "Bags", "/storefront/catalog/crescent-bag.webp", "Espresso crescent shoulder bag", "#essentials"),
        category("footwear", "Footwear", "/storefront/editorial/footwear.webp", "Putty suede court sneakers", "#essentials"),
        category("accessories", "Accessories", "/storefront/studio-frame.webp", "Black rectangular sunglasses", "#essentials"),
      ],
    }),
    seed("products", "featured", { title: "Trending now", description: "The pieces worth making room for.", count: trending.length, selectedIds: trending }),
    { ...seed("hero", "lookbook", {
      eyebrow: "THE URBAN STUDIO LOOKBOOK", title: "Well worn, well loved.", description: "Easy layers and quiet details that look as good together as they do apart.",
      button: "See new arrivals", buttonUrl: "#arrivals", media: sectionImage(asset("campaign-two"), "Cinnamon trench at a limestone doorway"), placement: "Left",
    }), layout: { padding: 0, width: "Wide", align: "Left", background: "", color: "", radius: 0 } },
    seed("products", "arrivals", { title: "New arrivals", description: "Fresh shapes and familiar favorites.", count: arrivals.length, selectedIds: arrivals }),
    seed("gallery", "collections", {
      title: "Featured collections", description: "Two ways to get dressed this season.", presentation: "Categories", columns: 2,
      images: [
        category("layers", "The Layers Edit", asset("campaign"), "Models in neutral linen and olive workwear", "#featured"),
        category("daily", "The Daily Carry", "/storefront/canvas-tote.webp", "Canvas tote in warm daylight", "#essentials"),
      ],
    }),
    seed("productCarousel", "essentials", {
      title: "Everyday essentials", description: "Bags, footwear, and finishing touches for a well-worn wardrobe.",
      count: carried.length, selectedIds: carried, perView: 3,
    }),
    seed("imageText", "studio", {
      title: "A note from the studio", description: "We work in small edits. Each piece starts with a simple question: will you reach for it tomorrow, and the week after that?",
      button: "Find your staples", buttonUrl: "#essentials",
      media: sectionImage(asset("studio"), "Neutral garments hanging neatly on a studio clothing rack"), placement: "Right",
    }),
    seed("testimonials", "notes"),
    seed("gallery", "partners", {
      title: "From our partner studios", description: "", presentation: "Brands", columns: 4,
      images: ["Mono Atelier", "Fieldwork Goods", "Morrow Studio", "Form & Loom", "The Linen Room", "North Standard"].map((name, index) =>
        category(`partner-${index + 1}`, name, "", "", "")),
    }),
    seed("gallery", "journal", {
      title: "Seen around the studio", description: "The Urban Studio journal in pictures.", presentation: "Social", columns: 4,
      images: pickProducts(["linen-camp-shirt", "canvas-tote", "studio-frame", "cashmere-scarf"]).map(product =>
        category(product.id, product.name, product.image, product.imageAlt === product.name ? product.description : product.imageAlt, "#essentials")),
    }),
    seed("newsletter", "studio-mail"),
    seed("faq", "questions"),
  ];
}

