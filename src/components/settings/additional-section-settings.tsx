import { sectionImage } from "@/data/section-library";
import { previewLink } from "@/lib/theme-values";
import { useStoreSection } from "@/state/theme-editor-state";
import type { StoreSection } from "@/types/store-section";
import { NumberSetting, SettingsGroup } from "./builder-fields";
import { CollectionSettings } from "./collection-settings";
import { PlaybackSettings } from "./carousel-settings";
import { ImageSettings } from "./image-settings";
import { ActionFields, CopyFields } from "./section-copy-fields";
import { ChoiceSetting } from "./settings-fields";
import { SettingsForm } from "./settings-form";

type ContentSection = StoreSection<"gallery" | "imageText" | "richText" | "promotion" | "testimonials" | "faq" | "newsletter">;

export function AdditionalSectionSettings({ section }: { section: ContentSection | StoreSection<"spacer"> }) {
  if (section.type === "spacer") return <SpacerSettings section={section} />;
  return <ContentSettings section={section} />;
}

function ContentSettings({ section }: { section: ContentSection }) {
  const { update } = useStoreSection(section);
  return (
    <>
      <div className="settings-group">
        <h3>Section content</h3>
        <CopyFields copy={section.config} onChange={patch => update(current => ({ ...current, config: { ...current.config, ...patch } }) as ContentSection)} />
      </div>
      <AdditionalFields section={section} />
    </>
  );
}

function AdditionalFields({ section }: { section: ContentSection }) {
  switch (section.type) {
    case "gallery": return <GallerySettings section={section} />;
    case "imageText": return <ImageTextSettings section={section} />;
    case "richText": return <RichTextSettings section={section} />;
    case "promotion": return <PromotionSettings section={section} />;
    case "testimonials": return <TestimonialSettings section={section} />;
    case "faq": return <FaqSettings section={section} />;
    case "newsletter": return <NewsletterSettings section={section} />;
  }
}

function GallerySettings({ section }: { section: StoreSection<"gallery"> }) {
  const { setConfig, update } = useStoreSection(section);
  return (
    <>
    <SettingsGroup label="Gallery images">
      <ChoiceSetting label="Gallery presentation" value={section.config.presentation} options={["Gallery", "Categories", "Social", "Brands"]}
        onChange={value => setConfig("presentation", value)} />
      <NumberSetting label="Gallery columns" min={1} max={4} value={section.config.columns} onChange={value => setConfig("columns", value)} />
      <CollectionSettings noun="Image" items={section.config.images} name={item => item.caption}
        makeItem={id => ({ id, caption: "New image", url: "", image: sectionImage() })}
        onChange={(change, discrete) => update(current => ({ ...current, config: { ...current.config, images: change(current.config.images) } }), discrete)}
        render={(item, change) => (
          <>
            <SettingsForm fields={[
              { type: "text", label: "Caption or brand name", value: item.caption, onChange: caption => change(current => ({ ...current, caption })) },
              { type: "url", label: "Image link", value: item.url, validateUrl: previewLink, onChange: url => change(current => ({ ...current, url })) },
            ]} />
            <ImageSettings image={item.image} onChange={(apply, discrete) => change(current => ({ ...current, image: apply(current.image) }), discrete)} />
          </>
        )} />
    </SettingsGroup>
    {section.config.presentation === "Brands" && <PlaybackSettings playback={section.config.playback} sectionId={section.id} multiple
      onChange={patch => update(current => ({ ...current, config: { ...current.config, playback: { ...current.config.playback, ...patch } } }))} />}
    </>
  );
}

function ImageTextSettings({ section }: { section: StoreSection<"imageText"> }) {
  const { update, setConfig } = useStoreSection(section);
  return (
    <>
      <SettingsGroup label="Call to action">
        <ActionFields action={section.config} onChange={patch => update(current => ({ ...current, config: { ...current.config, ...patch } }))} />
      </SettingsGroup>
      <SettingsGroup label="Section image">
        <ChoiceSetting label="Image placement" value={section.config.placement} options={["Left", "Right"]} onChange={value => setConfig("placement", value)} />
        <ImageSettings image={section.config.media} onChange={(apply, discrete) =>
          update(current => ({ ...current, config: { ...current.config, media: apply(current.config.media) } }), discrete)} />
      </SettingsGroup>
    </>
  );
}

function RichTextSettings({ section }: { section: StoreSection<"richText"> }) {
  const { update, setConfig } = useStoreSection(section);
  return (
    <SettingsGroup label="Body and link">
      <ChoiceSetting label="Text format" value={section.config.format} options={["Paragraphs", "Bullets"]} onChange={value => setConfig("format", value)} />
      <SettingsForm fields={[{ type: "textarea", label: "Body text", value: section.config.body, onChange: value => setConfig("body", value) }]} />
      <ActionFields action={section.config} onChange={patch => update(current => ({ ...current, config: { ...current.config, ...patch } }))} />
    </SettingsGroup>
  );
}

function PromotionSettings({ section }: { section: StoreSection<"promotion"> }) {
  const { update, setConfig } = useStoreSection(section);
  return (
    <SettingsGroup label="Promotion details">
      <SettingsForm fields={[{ type: "text", label: "Eyebrow", value: section.config.eyebrow, onChange: value => setConfig("eyebrow", value) }]} />
      <ActionFields action={section.config} onChange={patch => update(current => ({ ...current, config: { ...current.config, ...patch } }))} />
    </SettingsGroup>
  );
}

function TestimonialSettings({ section }: { section: StoreSection<"testimonials"> }) {
  const { update } = useStoreSection(section);
  return (
    <SettingsGroup label="Quotes">
      <CollectionSettings noun="Testimonial" items={section.config.entries} name={item => item.name}
        makeItem={id => ({ id, name: "New customer", role: "", quote: "" })}
        onChange={(apply, discrete) => update(current => ({ ...current, config: { ...current.config, entries: apply(current.config.entries) } }), discrete)}
        render={(item, change) => <SettingsForm fields={[
          { type: "textarea", label: "Quote", value: item.quote, onChange: quote => change(current => ({ ...current, quote })) },
          { type: "text", label: "Name", value: item.name, onChange: name => change(current => ({ ...current, name })) },
          { type: "text", label: "Attribution", value: item.role, onChange: role => change(current => ({ ...current, role })) },
        ]} />} />
    </SettingsGroup>
  );
}

function FaqSettings({ section }: { section: StoreSection<"faq"> }) {
  const { update } = useStoreSection(section);
  return (
    <SettingsGroup label="Questions">
      <CollectionSettings noun="Question" items={section.config.entries} name={item => item.question}
        makeItem={id => ({ id, question: "New question", answer: "" })}
        onChange={(apply, discrete) => update(current => ({ ...current, config: { ...current.config, entries: apply(current.config.entries) } }), discrete)}
        render={(item, change) => <SettingsForm fields={[
          { type: "text", label: "Question", value: item.question, onChange: question => change(current => ({ ...current, question })) },
          { type: "textarea", label: "Answer", value: item.answer, onChange: answer => change(current => ({ ...current, answer })) },
        ]} />} />
    </SettingsGroup>
  );
}

function NewsletterSettings({ section }: { section: StoreSection<"newsletter"> }) {
  const { setConfig } = useStoreSection(section);
  return (
    <SettingsGroup label="Preview form">
      <SettingsForm fields={[
        { type: "text", label: "Form button", value: section.config.button, onChange: value => setConfig("button", value) },
        { type: "text", label: "Email placeholder", value: section.config.placeholder, onChange: value => setConfig("placeholder", value) },
        { type: "textarea", label: "Preview confirmation", value: section.config.success, onChange: value => setConfig("success", value) },
      ]} />
    </SettingsGroup>
  );
}

function SpacerSettings({ section }: { section: StoreSection<"spacer"> }) {
  const { setConfig } = useStoreSection(section);
  return (
    <div className="settings-group">
      <h3>Divider</h3>
      <NumberSetting label="Spacer height" min={0} max={160} value={section.config.height} onChange={value => setConfig("height", value)} />
      <SettingsForm fields={[
        { type: "switch", label: "Show divider", value: section.config.divider, onChange: value => setConfig("divider", value) },
        { type: "color", label: "Divider color", value: section.config.lineColor, onChange: value => setConfig("lineColor", value) },
      ]} />
    </div>
  );
}

