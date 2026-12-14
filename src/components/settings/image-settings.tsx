import { imageUrl } from "@/lib/theme-values";
import { imageFits, imagePositions, imageRatios, type SectionImage } from "@/types/store-section";
import { NumberSetting } from "./builder-fields";
import { LocalImageSetting } from "./local-image-setting";
import { ChoiceSetting } from "./settings-fields";
import { SettingsForm } from "./settings-form";

export function ImageSettings({ image, onChange, label = "image", urlLabel = "Image URL" }: {
  image: SectionImage; onChange: (update: (current: SectionImage) => SectionImage, discrete?: boolean) => void; label?: string; urlLabel?: string;
}) {
  const appearance = image.appearance;
  function set<K extends keyof typeof appearance>(key: K, value: (typeof appearance)[K]) {
    onChange(current => ({ ...current, appearance: { ...current.appearance, [key]: value } }));
  }

  return (
    <div className="settings-group">
      <SettingsForm fields={[
        { type: "url", label: urlLabel, value: image.url, validateUrl: imageUrl, onChange: url => onChange(current => ({ ...current, url })) },
        { type: "text", label: "Alt text", value: appearance.alt, onChange: value => set("alt", value) },
        { type: "color", label: "Overlay color", value: appearance.overlay, onChange: value => set("overlay", value) },
      ]} />
      <LocalImageSetting label={label} image={image.upload} onChange={upload => onChange(current => ({ ...current, upload }), true)} />
      <ChoiceSetting label="Image fit" value={appearance.fit} options={imageFits} onChange={value => set("fit", value)} />
      <ChoiceSetting label="Image position" value={appearance.position} options={imagePositions} onChange={value => set("position", value)} />
      <ChoiceSetting label="Aspect ratio" value={appearance.ratio} options={imageRatios} onChange={value => set("ratio", value)} />
      <NumberSetting label="Overlay opacity (%)" min={0} max={100} value={appearance.opacity} onChange={value => set("opacity", value)} />
      <NumberSetting label="Image border radius" min={0} max={64} value={appearance.radius} onChange={value => set("radius", value)} />
    </div>
  );
}

