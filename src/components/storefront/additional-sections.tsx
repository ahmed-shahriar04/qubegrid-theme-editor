import { useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { storefrontLink } from "@/lib/storefront-links";
import type { SectionAction, SectionCopy, StoreSection } from "@/types/store-section";
import { StorefrontImage } from "./storefront-image";

export function SectionHeading({ copy }: { copy: SectionCopy }) {
  if (!copy.title.trim() && !copy.description.trim()) return null;
  return (
    <div className="builder-section-heading">
      {copy.title.trim() && <h2>{copy.title}</h2>}
      {copy.description.trim() && <p>{copy.description}</p>}
    </div>
  );
}

export function StoreAction({ action, anchors }: { action: SectionAction; anchors: readonly string[] }) {
  if (!action.button.trim()) return null;
  const link = storefrontLink(action.buttonUrl, anchors);
  return link ? <a {...link} className="store-cta">{action.button}<ArrowUpRight size={14} aria-hidden="true" /></a>
    : <p className="store-cta-unavailable">{action.button}</p>;
}

export function AdditionalSection({ section, anchors }: {
  section: Exclude<StoreSection, StoreSection<"hero" | "products" | "slideshow" | "productCarousel">>;
  anchors: readonly string[];
}) {
  switch (section.type) {
    case "gallery":
      return (
        <section className="builder-content">
          <SectionHeading copy={section.config} />
          {section.config.images.length ? (
            <div className="builder-gallery" data-stagger style={{ gridTemplateColumns: `repeat(${section.config.columns}, minmax(0, 1fr))` }}>
              {section.config.images.map(item => (
                <figure key={item.id}>
                  <StorefrontImage image={item.image} />
                  {item.caption.trim() && <figcaption>{item.caption}</figcaption>}
                </figure>
              ))}
            </div>
          ) : <p className="builder-empty">Add images to the gallery.</p>}
        </section>
      );
    case "imageText":
      return (
        <section className="builder-content builder-image-text" data-placement={section.config.placement}>
          <StorefrontImage image={section.config.media} />
          <div><SectionHeading copy={section.config} /><StoreAction action={section.config} anchors={anchors} /></div>
        </section>
      );
    case "richText": {
      const items = section.config.body.split(section.config.format === "Bullets" ? /\r?\n/ : /\r?\n\s*\r?\n/).map(line => line.trim()).filter(Boolean);
      return (
        <section className="builder-content builder-rich">
          <SectionHeading copy={section.config} />
          {section.config.format === "Bullets"
            ? <ul>{items.map((line, index) => <li key={index}>{line}</li>)}</ul>
            : items.map((line, index) => <p key={index}>{line}</p>)}
          <StoreAction action={section.config} anchors={anchors} />
        </section>
      );
    }
    case "promotion":
      return (
        <section className="builder-content builder-promotion">
          {section.config.eyebrow.trim() && <p className="builder-kicker">{section.config.eyebrow}</p>}
          <SectionHeading copy={section.config} />
          <StoreAction action={section.config} anchors={anchors} />
        </section>
      );
    case "testimonials":
      return (
        <section className="builder-content">
          <SectionHeading copy={section.config} />
          {section.config.entries.length ? <div className="builder-testimonials" data-stagger>
            {section.config.entries.map(item => <figure key={item.id}>
              <blockquote>“{item.quote}”</blockquote>
              <figcaption><strong>{item.name}</strong>{item.role && <span>{item.role}</span>}</figcaption>
            </figure>)}
          </div> : <p className="builder-empty">Add a testimonial to this section.</p>}
        </section>
      );
    case "faq":
      return (
        <section className="builder-content">
          <SectionHeading copy={section.config} />
          {section.config.entries.length ? <div className="builder-faq" data-stagger>
            {section.config.entries.map(item => <details key={item.id}>
              <summary>{item.question || "Untitled question"}</summary><p>{item.answer}</p>
            </details>)}
          </div> : <p className="builder-empty">Add a question to this section.</p>}
        </section>
      );
    case "newsletter":
      return <Newsletter config={section.config} />;
    case "spacer":
      return <div className="builder-spacer" aria-hidden="true" style={{ height: section.config.height }}>
        {section.config.divider && <span style={{ background: section.config.lineColor }} />}
      </div>;
  }
}

function Newsletter({ config }: { config: StoreSection<"newsletter">["config"] }) {
  const [submitted, setSubmitted] = useState(false);
  const id = useId();

  return (
    <section className="builder-content builder-newsletter">
      <SectionHeading copy={config} />
      <p id={`${id}-note`}>Newsletter preview. Addresses are not sent or stored.</p>
      <form aria-describedby={`${id}-note`} onSubmit={event => {
        event.preventDefault();
        event.currentTarget.reset();
        setSubmitted(true);
      }}>
        <label htmlFor={id}>Email address</label>
        <div className="builder-newsletter-row">
          <input id={id} type="email" required placeholder={config.placeholder} autoComplete="email" onChange={() => setSubmitted(false)} />
          <button className="store-cta" type="submit">{config.button.trim() || "Submit preview"}</button>
        </div>
      </form>
      <p className="builder-newsletter-feedback" role="status">{submitted ? config.success.trim() || "Preview complete." : ""}</p>
    </section>
  );
}

