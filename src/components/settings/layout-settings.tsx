import { useStoreSection } from "@/state/theme-editor-state";
import { alignmentOptions, widthOptions } from "@/types/theme";
import type { StoreSection } from "@/types/store-section";
import { NumberSetting, OptionalColor, SettingsGroup } from "./builder-fields";
import { ChoiceSetting } from "./settings-fields";

export function LayoutSettings({ section }: { section: StoreSection }) {
  const { update } = useStoreSection(section);
  const { layout } = section;
  function set<K extends keyof typeof layout>(key: K, value: (typeof layout)[K]) {
    update(current => ({ ...current, layout: { ...current.layout, [key]: value } }));
  }

  return (
    <SettingsGroup label="Layout and spacing">
      <ChoiceSetting label="Text alignment" value={layout.align} options={alignmentOptions} onChange={value => set("align", value)} />
      <ChoiceSetting label="Content width" value={layout.width} options={widthOptions} onChange={value => set("width", value)} />
      <NumberSetting label="Section padding" min={0} max={96} value={layout.padding} onChange={value => set("padding", value)} />
      <NumberSetting label="Section border radius" min={0} max={48} value={layout.radius} onChange={value => set("radius", value)} />
      <OptionalColor label="Section background" value={layout.background} fallback="#FFFFFF" onChange={value => set("background", value)} />
      <OptionalColor label="Section text color" value={layout.color} fallback="#25231F" onChange={value => set("color", value)} />
    </SettingsGroup>
  );
}

