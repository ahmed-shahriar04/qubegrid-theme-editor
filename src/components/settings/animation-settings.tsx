import { useStorefrontReducedMotion } from "@/hooks/use-storefront-reduced-motion";
import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { defaultAnimation } from "@/data/section-library";
import { replaySection } from "@/lib/section-preview";
import { useStoreSection } from "@/state/theme-editor-state";
import { animationEasings, animationTypes, type SectionAnimation, type StoreSection } from "@/types/store-section";
import { NumberSetting, SettingsGroup } from "./builder-fields";
import { ChoiceSetting } from "./settings-fields";
import { SettingsForm } from "./settings-form";

export function AnimationSettings({ section }: { section: StoreSection }) {
  const animation = section.animation ?? defaultAnimation;
  const reduced = useStorefrontReducedMotion();
  const { update } = useStoreSection(section);
  const canStagger = ["gallery", "products", "productCarousel", "testimonials", "faq"].includes(section.type);
  const types = canStagger ? animationTypes : animationTypes.filter(type => type !== "Staggered");
  function change(patch: Partial<SectionAnimation>) {
    update(current => ({ ...current, animation: { ...(current.animation ?? defaultAnimation), ...patch } }));
  }

  return (
    <SettingsGroup label="Animation">
      <SettingsForm fields={[
        { type: "switch", label: "Enable section animation", value: animation.enabled, onChange: enabled => change({ enabled }) },
        { type: "switch", label: "Reveal when scrolled into view", value: animation.reveal, onChange: reveal => change({ reveal }) },
      ]} />
      <ChoiceSetting label="Animation type" value={animation.type} options={types} onChange={type => change({ type })} />
      <ChoiceSetting label="Easing" value={animation.easing} options={animationEasings} onChange={easing => change({ easing })} />
      <NumberSetting label="Duration (ms)" min={100} max={2000} value={animation.duration} onChange={duration => change({ duration })} />
      <NumberSetting label="Delay (ms)" min={0} max={2000} value={animation.delay} onChange={delay => change({ delay })} />
      <Button type="button" variant="outline" disabled={Boolean(reduced || !section.enabled || !animation.enabled || animation.type === "None")}
        onClick={() => replaySection(section.id)}><Play /> Replay animation</Button>
      {reduced && <p className="setting-hint">Animations are off while reduced motion is enabled.</p>}
    </SettingsGroup>
  );
}

