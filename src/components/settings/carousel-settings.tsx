import { newSlide } from "@/data/section-library";
import { useStoreSection } from "@/state/theme-editor-state";
import { animationEasings, carouselDirections, carouselTransitions, type CarouselOptions, type StoreSection } from "@/types/store-section";
import { carouselReplayEvent } from "@/lib/section-preview";
import { Button } from "@/components/ui/button";
import { ActionFields, CopyFields } from "./section-copy-fields";
import { NumberSetting, SettingsGroup } from "./builder-fields";
import { CollectionSettings } from "./collection-settings";
import { ImageSettings } from "./image-settings";
import { ProductSettings } from "./section-settings";
import { ChoiceSetting } from "./settings-fields";
import { SettingsForm } from "./settings-form";

export function PlaybackSettings({ playback, sectionId, multiple, onChange }: {
  playback: CarouselOptions; sectionId: string; multiple?: boolean; onChange: (patch: Partial<CarouselOptions>) => void;
}) {
  return (
    <SettingsGroup label="Carousel playback">
      <ChoiceSetting label="Transition" options={carouselTransitions} value={playback.transition} onChange={transition => onChange({ transition })} />
      {playback.transition === "Slide" && <ChoiceSetting label="Slide direction" options={carouselDirections} value={playback.direction} onChange={direction => onChange({ direction })} />}
      <NumberSetting label="Transition duration (ms)" min={100} max={1500} value={playback.duration} onChange={duration => onChange({ duration })} />
      <ChoiceSetting label="Transition easing" options={animationEasings} value={playback.easing} onChange={easing => onChange({ easing })} />
      <NumberSetting label="Slide spacing (px)" min={0} max={36} value={playback.gap} onChange={gap => onChange({ gap })} />
      {multiple && <>
        <NumberSetting label="Items on mobile" min={1} max={2} value={playback.mobileItems} onChange={mobileItems => onChange({ mobileItems })} />
        <NumberSetting label="Items on tablet" min={1} max={4} value={playback.tabletItems} onChange={tabletItems => onChange({ tabletItems })} />
      </>}
      <NumberSetting label="Autoplay interval (seconds)" min={2} max={15} value={playback.interval} onChange={interval => onChange({ interval })} />
      <SettingsForm fields={[
        { type: "switch", label: "Autoplay", value: playback.autoplay, onChange: autoplay => onChange({ autoplay }) },
        { type: "switch", label: "Pause on hover", value: playback.pauseOnHover, onChange: pauseOnHover => onChange({ pauseOnHover }) },
        { type: "switch", label: "Pause on focus", value: playback.pauseOnFocus, onChange: pauseOnFocus => onChange({ pauseOnFocus }) },
        { type: "switch", label: "Loop continuously", value: playback.loop, onChange: loop => onChange({ loop }) },
        { type: "switch", label: "Show navigation arrows", value: playback.arrows, onChange: arrows => onChange({ arrows, dots: arrows ? playback.dots : true }) },
        { type: "switch", label: "Show pagination dots", value: playback.dots, onChange: dots => onChange({ dots, arrows: dots ? playback.arrows : true }) },
      ]} />
      <Button type="button" variant="outline" onClick={() => window.dispatchEvent(new CustomEvent(carouselReplayEvent, { detail: sectionId }))}>Replay carousel animation</Button>
      <p className="setting-hint">Replay requires at least two pages. Reduced motion disables autoplay.</p>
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
        <ChoiceSetting label="Slideshow layout" value={section.config.presentation} options={["Split", "Editorial"]}
          onChange={presentation => update(current => ({ ...current, config: { ...current.config, presentation } }))} />
      </div>
      <SettingsGroup label="Slides">
        <CollectionSettings noun="Slide" items={section.config.slides} name={slide => slide.title}
          makeItem={newSlide}
          onChange={(apply, discrete) => update(current => ({ ...current, config: { ...current.config, slides: apply(current.config.slides) } }), discrete)}
          render={(slide, change) => <>
            <SettingsForm fields={[{ type: "text", label: "Eyebrow", value: slide.eyebrow,
              onChange: eyebrow => change(current => ({ ...current, eyebrow })) }]} />
            <CopyFields copy={slide} onChange={patch => change(current => ({ ...current, ...patch }))} />
            <ActionFields action={slide} onChange={patch => change(current => ({ ...current, ...patch }))} />
            <ImageSettings image={slide.image} onChange={(apply, discrete) => change(current => ({ ...current, image: apply(current.image) }), discrete)} />
          </>} />
      </SettingsGroup>
      <PlaybackSettings playback={section.config.playback} sectionId={section.id} onChange={patch =>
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
      <PlaybackSettings playback={section.config.playback} sectionId={section.id} multiple onChange={patch =>
        update(current => ({ ...current, config: { ...current.config, playback: { ...current.config.playback, ...patch } } }))} />
    </>
  );
}

