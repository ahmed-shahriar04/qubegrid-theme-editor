import { Columns2, GalleryHorizontalEnd, Image, Images, Mail, Megaphone, MessageCircleQuestion, Quote, SeparatorHorizontal, ShoppingBag, Text, Presentation } from "lucide-react";
import type { CarouselOptions, ProductCardStyle, SectionAnimation, Slide, SectionKind, SectionImage, SectionLayout, StoreSection } from "@/types/store-section";
import { products } from "./products";

export const sectionLibrary = {
  hero: { label: "Hero Banner", icon: Image },
  products: { label: "Featured Products", icon: ShoppingBag },
  slideshow: { label: "Slideshow", icon: Presentation },
  productCarousel: { label: "Product Carousel", icon: GalleryHorizontalEnd },
  gallery: { label: "Image Gallery", icon: Images },
  imageText: { label: "Image with Text", icon: Columns2 },
  richText: { label: "Rich Text", icon: Text },
  promotion: { label: "Promotional Banner", icon: Megaphone },
  testimonials: { label: "Testimonials", icon: Quote },
  faq: { label: "FAQ Accordion", icon: MessageCircleQuestion },
  newsletter: { label: "Newsletter Form Preview", icon: Mail },
  spacer: { label: "Spacer or Divider", icon: SeparatorHorizontal },
};

export const defaultSectionLayout: SectionLayout = {
  padding: 0, width: "Theme", align: "Left", background: "", color: "", radius: 0,
};

export function sectionImage(url = "", alt = "", position: SectionImage["appearance"]["position"] = "Center"): SectionImage {
  return { url, upload: null, appearance: { alt, fit: "Cover", position, ratio: "Auto", radius: 0, overlay: "#000000", opacity: 0 } };
}

export const defaultAnimation: SectionAnimation = {
  enabled: true, type: "Fade In", duration: 220, delay: 0, easing: "Ease out", reveal: false,
};

export const defaultPlayback: CarouselOptions = {
  transition: "Slide", interval: 5, autoplay: false, loop: true, arrows: true, dots: true,
  direction: "Right to left", duration: 420, easing: "Ease in out",
  pauseOnHover: true, pauseOnFocus: true, gap: 16, mobileItems: 1, tabletItems: 2,
};

export const defaultCardStyle: ProductCardStyle = {
  radius: 2, ratio: "Portrait", hover: "Lift", shadow: "Soft", secondary: true, badges: true, quickView: true, wishlist: true, columns: 4, gap: 20,
};

export function newSlide(id: string): Slide {
  return { id, eyebrow: "", title: "New slide", description: "", button: "", buttonUrl: "", image: sectionImage() };
}

export function sectionId() {
  return `section-${crypto.getRandomValues(new Uint32Array(4)).join("-")}`;
}

export function createSection(type: SectionKind, id = sectionId()): StoreSection {
  const base = { id, enabled: true, layout: { ...defaultSectionLayout }, animation: { ...defaultAnimation } };

  switch (type) {
    case "hero":
      return {
        ...base,
        type,
        config: {
          eyebrow: "THE EVERYDAY COLLECTION",
          title: "Everyday, elevated.",
          description: "A quieter take on modern essentials. Thoughtfully chosen pieces made to go wherever life takes you.",
          button: "Explore collection",
          buttonUrl: "#featured",
          media: sectionImage("/storefront/collection.webp", "Model in a beige trench coat beside sunlit stone architecture", "Upper third"),
          showImage: true,
          placement: "Right",
        },
      };
    case "products":
      return {
        ...base,
        type,
        config: {
          title: "Featured products",
          description: "The pieces we keep coming back to.",
          showPrices: true,
          count: 4,
          selectedIds: products.map(product => product.id),
          card: { ...defaultCardStyle },
        },
      };
    case "slideshow":
      return { ...base, type, config: {
        title: "Inside the collection", description: "Meet the pieces designed to live with you.",
        playback: { ...defaultPlayback }, presentation: "Split",
        slides: [
          { ...newSlide("everyday"), title: "Everyday, elevated.", description: "A quieter take on everyday dressing.",
            button: "Explore the collection", buttonUrl: "#featured",
            image: sectionImage("/storefront/collection.webp", "Model in a beige trench coat in warm daylight") },
          { ...newSlide("canvas"), title: "Room for the whole day", description: "A warm canvas tote that goes wherever you do.",
            button: "See featured products", buttonUrl: "#featured", image: sectionImage(products[0].image, products[0].imageAlt) },
        ],
      } };
    case "productCarousel":
      return { ...base, type, config: {
        title: "Browse the collection", description: "A closer look at three everyday staples.",
        showPrices: true, count: 8, selectedIds: products.map(product => product.id),
        perView: 2, playback: { ...defaultPlayback },
        card: { ...defaultCardStyle },
      } };
    case "gallery":
      return { ...base, type, config: {
        title: "A closer look", description: "The details that make our everyday pieces worth keeping.", columns: 3, presentation: "Gallery", playback: { ...defaultPlayback },
        images: products.slice(0, 3).map(product => ({
          id: product.id, caption: product.name, url: "", image: sectionImage(product.image, product.imageAlt),
        })),
      } };
    case "imageText":
      return { ...base, type, config: {
        title: "A bag for every day", description: "An easy-carry canvas tote with room for everything from a morning market trip to an afternoon at the studio.",
        button: "Explore featured products", buttonUrl: "#featured", media: sectionImage(products[0].image, products[0].imageAlt), placement: "Left",
      } };
    case "richText":
      return { ...base, type, config: {
        title: "Buy thoughtfully", description: "A note from Urban Studio",
        body: "We build collections around pieces that earn their place in your routine.\n\nWe choose useful materials, simple silhouettes, and colors that work together.",
        button: "About the studio", buttonUrl: "#about", format: "Paragraphs",
      } };
    case "promotion":
      return { ...base, type, config: {
        eyebrow: "THIS WEEKEND", title: "The everyday edit", description: "Discover a small collection of favorites styled for wherever the weekend takes you.",
        button: "Shop the edit", buttonUrl: "#featured",
      } };
    case "testimonials":
      return { ...base, type, config: {
        title: "In good company", description: "Notes from the Urban Studio community.",
        entries: [
          { id: "maya", quote: "The tote fits everything I need for a full day out and still looks put together.", name: "Maya R.", role: "Verified mock customer" },
          { id: "sam", quote: "The sneakers are the first thing I pack when I travel.", name: "Sam L.", role: "Verified mock customer" },
        ],
      } };
    case "faq":
      return { ...base, type, config: {
        title: "Good to know", description: "Answers to common questions about the collection.",
        entries: [
          { id: "shipping", question: "When will my order ship?", answer: "Our sample shipping policy is two to three business days." },
          { id: "care", question: "How should I care for the canvas tote?", answer: "Spot clean with mild soap and let it air dry." },
        ],
      } };
    case "newsletter":
      return { ...base, type, config: {
        title: "Notes from the studio", description: "An occasional note on new collections and things we love.",
        button: "Sign up", placeholder: "you@example.com", success: "Thanks for trying the newsletter preview.",
      } };
    case "spacer":
      return { ...base, type, config: { title: "Spacer or Divider", height: 44, divider: true, lineColor: "#D5C5B2" } };
  }
}
