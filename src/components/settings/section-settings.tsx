import { useState } from "react";
import { products } from "@/data/storefront";
import { previewLink } from "@/lib/theme-values";
import type { ProductCardStyle, StoreSection } from "@/types/store-section";
import { productCategories } from "@/types/theme";
import { useStoreSection } from "@/state/theme-editor-state";
import { NumberSetting, SettingsGroup } from "./builder-fields";
import { ImageSettings } from "./image-settings";
import { ChoiceSetting, TextSetting, ToggleSetting } from "./settings-fields";
import { SettingsForm } from "./settings-form";

export function HeroSettings({ section }: { section: StoreSection<"hero"> }) {
  const settings = section.config;
  const { setConfig, setEnabled, update } = useStoreSection(section);

  return (
    <>
      <div className="settings-group">
        <h3>Hero content</h3>
        <SettingsForm fields={[
          { type: "switch", label: "Show hero section", value: section.enabled, onChange: setEnabled },
          { type: "text", label: "Eyebrow", value: settings.eyebrow, onChange: value => setConfig("eyebrow", value) },
          { type: "text", label: "Heading", value: settings.title, onChange: value => setConfig("title", value) },
          { type: "textarea", label: "Subheading", value: settings.description, onChange: value => setConfig("description", value) },
          { type: "text", label: "Button text", value: settings.button, onChange: value => setConfig("button", value) },
          { type: "url", label: "Button URL", value: settings.buttonUrl, validateUrl: previewLink, onChange: value => setConfig("buttonUrl", value) },
        ]} />
      </div>
      <SettingsGroup label="Hero image">
        <ToggleSetting label="Show hero image" checked={settings.showImage} onChange={value => setConfig("showImage", value)} />
        <ChoiceSetting label="Image placement" value={settings.placement} options={["Left", "Right", "Above", "Below"]}
          onChange={value => setConfig("placement", value)} />
        <ImageSettings image={settings.media} urlLabel="Background image URL" label="hero image"
          onChange={(change, discrete) => update(current => ({ ...current, config: { ...current.config, media: change(current.config.media) } }), discrete)} />
      </SettingsGroup>
    </>
  );
}

export function ProductSettings<T extends StoreSection<"products" | "productCarousel">>({ section }: { section: T }) {
  const settings = section.config;
  const { setConfig, setEnabled, update } = useStoreSection(section);
  const shown = section.enabled ? Math.min(settings.count, settings.selectedIds.length) : 0;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All categories");
  const matches = products.filter(product => (category === "All categories" || product.category === category)
    && product.name.toLowerCase().includes(query.trim().toLowerCase()));

  function setCard<K extends keyof ProductCardStyle>(field: K, value: ProductCardStyle[K]) {
    update(current => ({ ...current, config: { ...current.config, card: { ...current.config.card, [field]: value } } }));
  }

  function toggleProduct(id: string, selected: boolean) {
    update(current => ({
      ...current,
      config: {
        ...current.config,
        selectedIds: selected ? [...new Set([...current.config.selectedIds, id])] : current.config.selectedIds.filter(productId => productId !== id),
      },
    }));
  }

  return (
    <>
      <div className="settings-group">
        <h3>Section content</h3>
        <SettingsForm fields={[
          { type: "switch", label: "Show featured products", value: section.enabled, onChange: setEnabled },
          { type: "text", label: "Heading", value: settings.title, onChange: value => setConfig("title", value) },
          { type: "textarea", label: "Description", value: settings.description, onChange: value => setConfig("description", value) },
          { type: "switch", label: "Show prices", value: settings.showPrices, onChange: value => setConfig("showPrices", value) },
        ]} />
      </div>
      <SettingsGroup label="Product selection">
        <NumberSetting label="Number of products" value={settings.count} min={1} max={products.length} onChange={value => setConfig("count", value)} />
        <ChoiceSetting label="Filter by category" value={category} options={["All categories", ...productCategories]} onChange={setCategory} />
        <TextSetting label="Find products" value={query} onChange={setQuery} />
        <div className="product-picker" role="group" aria-label="Available products">
        {matches.map(product => (
          <ToggleSetting key={product.id} label={product.name} checked={settings.selectedIds.includes(product.id)}
            onChange={selected => toggleProduct(product.id, selected)} />
        ))}
        {matches.length === 0 && <p className="setting-hint">No products match these filters.</p>}
        </div>
        <p className="setting-hint">{shown} of {settings.selectedIds.length} selected products shown</p>
      </SettingsGroup>
      <SettingsGroup label="Product cards">
        <ChoiceSetting label="Card image aspect ratio" value={settings.card.ratio} options={["Portrait", "Square", "Landscape"]} onChange={value => setCard("ratio", value)} />
        <ChoiceSetting label="Card hover" value={settings.card.hover} options={["Lift", "Zoom", "None"]} onChange={value => setCard("hover", value)} />
        <ChoiceSetting label="Card shadow" value={settings.card.shadow} options={["None", "Soft", "Strong"]} onChange={value => setCard("shadow", value)} />
        <NumberSetting label="Card border radius" min={0} max={40} value={settings.card.radius} onChange={value => setCard("radius", value)} />
        {section.type === "products" && <NumberSetting label="Grid columns" min={2} max={6} value={settings.card.columns} onChange={value => setCard("columns", value)} />}
        <NumberSetting label="Card spacing" min={4} max={36} value={settings.card.gap} onChange={value => setCard("gap", value)} />
        <ToggleSetting label="Reveal secondary image" checked={settings.card.secondary} onChange={value => setCard("secondary", value)} />
        <ToggleSetting label="Show Quick View" checked={settings.card.quickView} onChange={value => setCard("quickView", value)} />
        <ToggleSetting label="Show wishlist" checked={settings.card.wishlist} onChange={value => setCard("wishlist", value)} />
        <ToggleSetting label="Show product badges" checked={settings.card.badges} onChange={value => setCard("badges", value)} />
      </SettingsGroup>
    </>
  );
}

