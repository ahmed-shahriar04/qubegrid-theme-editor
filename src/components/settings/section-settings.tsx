import { products } from "@/data/storefront";
import { previewLink } from "@/lib/theme-values";
import type { StoreSection } from "@/types/store-section";
import { useStoreSection } from "@/state/theme-editor-state";
import { SettingsGroup } from "./builder-fields";
import { ImageSettings } from "./image-settings";
import { ChoiceSetting, ToggleSetting } from "./settings-fields";
import { SettingsForm } from "./settings-form";

const productCounts = products.map((_, index) => String(index + 1));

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
        <ChoiceSetting label="Number of products" value={String(settings.count)} options={productCounts}
          onChange={value => setConfig("count", Number(value))} />
        {products.map(product => (
          <ToggleSetting key={product.id} label={product.name} checked={settings.selectedIds.includes(product.id)}
            onChange={selected => toggleProduct(product.id, selected)} />
        ))}
        <p className="setting-hint">{shown} of {settings.selectedIds.length} selected products shown</p>
      </SettingsGroup>
    </>
  );
}

