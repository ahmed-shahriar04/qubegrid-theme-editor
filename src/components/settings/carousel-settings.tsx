import { newSlide } from "@/data/section-library";
import { useStoreSection } from "@/state/theme-editor-state";
import type { CarouselOptions, StoreSection } from "@/types/store-section";
import { ActionFields, CopyFields } from "./additional-section-settings";
import { NumberSetting, SettingsGroup } from "./builder-fields";
import { CollectionSettings } from "./collection-settings";
import { ImageSettings } from "./image-settings";
import { ProductSettings } from "./section-settings";
import { ChoiceSetting } from "./settings-fields";
import { SettingsForm } from "./settings-form";

function PlaybackSettings({ playback, onChange }: { playback: CarouselOptions; onChange: (patch: Partial<CarouselOptions>) => void }) {
  return (
    <SettingsGroup label="Carousel playback">
      <ChoiceSetting label="Transition" options={["Slide", "Fade"]} value={playback.transition} onChange={transition => onChange({ transition })} />
      <NumberSetting label="Autoplay interval (seconds)" min={2} max={15} value={playback.interval} onChange={interval => onChange({ interval })} />
      <SettingsForm fields={[
        { type: "switch", label: "Autoplay", value: playback.autoplay, onChange: autoplay => onChange({ autoplay }) },
        { type: "switch", label: "Loop continuously", value: playback.loop, onChange: loop => onChange({ loop }) },
        { type: "switch", label: "Show navigation arrows", value: playback.arrows, onChange: arrows => onChange({ arrows, dots: arrows ? playback.dots : true }) },
        { type: "switch", label: "Show pagination dots", value: playback.dots, onChange: dots => onChange({ dots, arrows: dots ? playback.arrows : true }) },
      ]} />
      <p className="setting-hint">At least one navigation control stays visible. Autoplay pauses on hover or focus, and reduced motion turns it off.</p>
    </SettingsGroup>
  );
}

export function SlideshowSettings({ section }: { section: StoreSection<"slideshow"> }) {
  const { update, setEnabled } = useStoreSection(section);
  return (
    <>
      <div className="settings-group">
        <h3>Slideshow content</h3>
        <SettingsForm fields={[{ type: "switch", label: "Show slideshow", value: section.enabled, onChange: setEnabled }]} />
        <CopyFields copy={section.config} onChange={patch => update(current => ({ ...current, config: { ...current.config, ...patch } }))} />
      </div>
      <SettingsGroup label="Slides">
        <CollectionSettings noun="Slide" items={section.config.slides} name={slide => slide.title}
          makeItem={newSlide}
          onChange={(apply, discrete) => update(current => ({ ...current, config: { ...current.config, slides: apply(current.config.slides) } }), discrete)}
          render={(slide, change) => <>
            <CopyFields copy={slide} onChange={patch => change(current => ({ ...current, ...patch }))} />
            <ActionFields action={slide} onChange={patch => change(current => ({ ...current, ...patch }))} />
            <ImageSettings image={slide.image} onChange={(apply, discrete) => change(current => ({ ...current, image: apply(current.image) }), discrete)} />
          </>} />
      </SettingsGroup>
      <PlaybackSettings playback={section.config.playback} onChange={patch =>
        update(current => ({ ...current, config: { ...current.config, playback: { ...current.config.playback, ...patch } } }))} />
    </>
  );
}

export function ProductCarouselSettings({ section }: { section: StoreSection<"productCarousel"> }) {
  const { update, setConfig } = useStoreSection(section);
  return (
    <>
      <ProductSettings section={section} />
      <SettingsGroup label="Responsive items">
        <NumberSetting label="Products per view on wide screens" min={1} max={3} value={section.config.perView} onChange={value => setConfig("perView", value)} />
      </SettingsGroup>
      <PlaybackSettings playback={section.config.playback} onChange={patch =>
        update(current => ({ ...current, config: { ...current.config, playback: { ...current.config.playback, ...patch } } }))} />
    </>
  );
}

