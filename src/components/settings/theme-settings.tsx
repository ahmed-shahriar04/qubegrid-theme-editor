import { imageUrl, webUrl } from "@/lib/theme-values";
import { useThemeSection } from "@/state/theme-editor-state";
import { alignmentOptions, themeFonts } from "@/types/theme";
import { NumberSetting, OptionalColor, SettingsGroup } from "./builder-fields";
import { LinksSettings } from "./links-settings";
import { LoadingSettings } from "./loading-settings";
import { LocalImageSetting } from "./local-image-setting";
import { ChoiceSetting } from "./settings-fields";
import { SettingsForm } from "./settings-form";

export function GeneralSettings() {
  const { settings, setField } = useThemeSection("general");

  return (
    <>
      <SettingsGroup label="Store identity">
        <SettingsForm fields={[
          { type: "text", label: "Store name", value: settings.name, onChange: value => setField("name", value) },
          { type: "textarea", label: "Store description", value: settings.description, onChange: value => setField("description", value) },
          { type: "text", label: "Store tagline", value: settings.tagline, onChange: value => setField("tagline", value) },
          { type: "url", label: "Storefront favicon URL", value: settings.faviconUrl, validateUrl: imageUrl, onChange: value => setField("faviconUrl", value) },
        ]} />
        <p className="setting-hint">The favicon is shown in the preview toolbar.</p>
      </SettingsGroup>
      <SettingsGroup label="Brand colors">
        <SettingsForm fields={[
          { type: "color", label: "Primary color", value: settings.primary, onChange: value => setField("primary", value) },
          { type: "color", label: "Secondary color", value: settings.secondary, onChange: value => setField("secondary", value) },
          { type: "color", label: "Accent color", value: settings.accent, onChange: value => setField("accent", value) },
        ]} />
        <OptionalColor label="Background color" value={settings.background} fallback={settings.secondary} onChange={value => setField("background", value)} />
        <OptionalColor label="Text color" value={settings.text} fallback={settings.primary} onChange={value => setField("text", value)} />
      </SettingsGroup>
      <SettingsGroup label="Typography">
        <ChoiceSetting label="Font family" value={settings.font} options={themeFonts} onChange={value => setField("font", value)} />
        <ChoiceSetting label="Font weight" value={String(settings.fontWeight)} options={["300", "400", "500", "600", "700"]} onChange={value => setField("fontWeight", Number(value))} />
        <NumberSetting label="Font size" min={12} max={24} value={settings.fontSize} onChange={value => setField("fontSize", value)} />
      </SettingsGroup>
      <SettingsGroup label="Buttons and layout">
        <ChoiceSetting label="Button style" value={settings.buttonStyle} options={["Filled", "Outline", "Soft"]} onChange={value => setField("buttonStyle", value)} />
        <ChoiceSetting label="Storefront container width" value={settings.width} options={["Narrow", "Wide", "Full"]} onChange={value => setField("width", value)} />
        <SettingsForm fields={[
          { type: "switch", label: "Smooth storefront scrolling", value: settings.smoothScroll, onChange: value => setField("smoothScroll", value) },
        ]} />
        <NumberSetting label="Button border radius" min={0} max={40} value={settings.buttonRadius} onChange={value => setField("buttonRadius", value)} />
        <NumberSetting label="Global section spacing" min={0} max={96} value={settings.sectionSpacing} onChange={value => setField("sectionSpacing", value)} />
      </SettingsGroup>
      <LoadingSettings />
    </>
  );
}

export function HeaderSettings() {
  const { settings, setField, update } = useThemeSection("header");

  return (
    <>
      <SettingsGroup label="Brand and layout">
        <SettingsForm fields={[
          { type: "url", label: "Logo URL", value: settings.logoUrl, onChange: value => setField("logoUrl", value), validateUrl: imageUrl },

          { type: "switch", label: "Sticky header", value: settings.sticky, onChange: value => setField("sticky", value) },
        ]} />
        <ChoiceSetting label="Logo alignment" value={settings.logoAlignment} options={alignmentOptions} onChange={value => setField("logoAlignment", value)} />
        <LocalImageSetting label="logo image" image={settings.logoUpload} onChange={image => setField("logoUpload", image, true)} />
        <NumberSetting label="Logo width" min={40} max={260} value={settings.logoWidth} onChange={value => setField("logoWidth", value)} />
        <NumberSetting label="Header height" min={40} max={140} value={settings.height} onChange={value => setField("height", value)} />
        <NumberSetting label="Header spacing" min={0} max={40} value={settings.spacing} onChange={value => setField("spacing", value)} />
        <OptionalColor label="Header background" value={settings.background} fallback="#FFFFFF" onChange={value => setField("background", value)} />
        <OptionalColor label="Header text color" value={settings.text} fallback="#25231F" onChange={value => setField("text", value)} />
      </SettingsGroup>
      <SettingsGroup label="Announcement bar">
        <SettingsForm fields={[
          { type: "switch", label: "Show announcement", value: settings.showAnnouncement, onChange: value => setField("showAnnouncement", value) },
          { type: "textarea", label: "Announcement text", value: settings.announcement, onChange: value => setField("announcement", value) },
          { type: "switch", label: "Animate announcement on entry", value: settings.announcementMotion, onChange: value => setField("announcementMotion", value) },
        ]} />
        <OptionalColor label="Announcement background" value={settings.announcementBackground} fallback="#25231F" onChange={value => setField("announcementBackground", value)} />
        <OptionalColor label="Announcement text color" value={settings.announcementText} fallback="#FFFFFF" onChange={value => setField("announcementText", value)} />
      </SettingsGroup>
      <SettingsGroup label="Navigation">
        <LinksSettings items={settings.navigation} itemLabel="Menu item"
          onChange={change => update(current => ({ ...current, navigation: change(current.navigation) }))} />
      </SettingsGroup>
    </>
  );
}

export function FooterSettings() {
  const { settings, setField, update } = useThemeSection("footer");

  return (
    <>
      <SettingsGroup label="Brand and content">
        <SettingsForm fields={[
          { type: "url", label: "Footer logo URL", value: settings.logoUrl, onChange: value => setField("logoUrl", value), validateUrl: imageUrl },
          { type: "textarea", label: "Brand description", value: settings.description, onChange: value => setField("description", value) },
          { type: "text", label: "Copyright text", value: settings.copyright, onChange: value => setField("copyright", value) },
          { type: "switch", label: "Show back-to-top link", value: settings.backToTop, onChange: value => setField("backToTop", value) },
        ]} />
        <LocalImageSetting label="footer logo" image={settings.logoUpload} onChange={image => setField("logoUpload", image, true)} />
      </SettingsGroup>
      <SettingsGroup label="Contact">
        <SettingsForm fields={[
          { type: "text", label: "Contact email", value: settings.email, onChange: value => setField("email", value) },
          { type: "text", label: "Phone", value: settings.phone, onChange: value => setField("phone", value) },
          { type: "textarea", label: "Address", value: settings.address, onChange: value => setField("address", value) },
        ]} />
      </SettingsGroup>
      <SettingsGroup label="Social links">
        <LinksSettings items={settings.socials} itemLabel="Social link" validateUrl={webUrl}
          onChange={change => update(current => ({ ...current, socials: change(current.socials) }))} />
      </SettingsGroup>
      <SettingsGroup label="Quick links">
        <LinksSettings items={settings.links} itemLabel="Quick link"
          onChange={change => update(current => ({ ...current, links: change(current.links) }))} />
      </SettingsGroup>
      <SettingsGroup label="Footer appearance">
        <SettingsForm fields={[
          { type: "select", label: "Footer layout", value: settings.layout, options: ["Columns", "Stacked"], onChange: value => setField("layout", value) },
        ]} />
        {settings.layout === "Columns" && <NumberSetting label="Footer columns" min={1} max={4} value={settings.columns} onChange={value => setField("columns", value)} />}
        <OptionalColor label="Footer background" value={settings.background} fallback="#F5EFE6" onChange={value => setField("background", value)} />
        <OptionalColor label="Footer text color" value={settings.text} fallback="#25231F" onChange={value => setField("text", value)} />
      </SettingsGroup>
    </>
  );
}

