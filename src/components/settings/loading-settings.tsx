import type { CSSProperties } from "react";
import { CircleDashed, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { readableInk } from "@/lib/storefront-colors";
import { imageUrl } from "@/lib/theme-values";
import { useThemeEditor, useThemeSection } from "@/state/theme-editor-state";
import { loadingStyles } from "@/types/theme";
import { StoreLogo } from "@/components/storefront/storefront-header";
import { SettingsGroup } from "./builder-fields";
import { ChoiceSetting } from "./settings-fields";
import { SettingsForm } from "./settings-form";

export function LoadingSettings() {
  const { theme } = useThemeEditor();
  const { settings, update } = useThemeSection("general");
  const { loading } = settings;
  const surface = settings.background || settings.secondary;
  const logo = theme.header.logoUpload?.dataUrl ?? imageUrl(theme.header.logoUrl);

  function set<K extends keyof typeof loading>(key: K, value: (typeof loading)[K]) {
    update(current => ({ ...current, loading: { ...current.loading, [key]: value } }));
  }

  return (
    <SettingsGroup label="Loading appearance">
      <ChoiceSetting label="Loading style" value={loading.style} options={loadingStyles} onChange={value => set("style", value)} />
      {loading.style !== "None" && <SettingsForm fields={[
        { type: "color", label: "Loading color", value: loading.color, onChange: value => set("color", value) },
        { type: "text", label: "Loading label", value: loading.label, onChange: value => set("label", value) },
      ]} />}
      <Dialog>
        <DialogTrigger render={<Button type="button" variant="outline" disabled={loading.style === "None"} />}>
          <Play size={15} aria-hidden="true" />Preview loading
        </DialogTrigger>
        <DialogContent showCloseButton={false} className="builder-loading-dialog">
          <DialogTitle>Storefront loading preview</DialogTitle>
          <DialogDescription>This preview shows the chosen appearance. The storefront continues to load normally.</DialogDescription>
          <div className="builder-loading-demo" aria-label={`${loading.style} loading appearance`}
            style={{ background: surface, color: readableInk(surface, settings.text || settings.primary), "--loading-color": loading.color } as CSSProperties}>
            {loading.style === "Spinner" && <CircleDashed className="builder-loading-spinner" size={34} aria-hidden="true" />}
            {loading.style === "Brand logo" && <div className="builder-loading-brand">
              {logo ? <StoreLogo url={logo} name={settings.name || "Urban Studio"} /> : settings.name || "Urban Studio"}
            </div>}
            {loading.style === "Progress indicator" && <div className="builder-loading-progress" aria-hidden="true"><span /></div>}
            {loading.style === "Pulse" && <div className="builder-loading-pulse" aria-hidden="true"><i /><i /><i /></div>}
            {loading.style === "Skeleton preview" && <div className="builder-loading-skeleton" aria-hidden="true"><i /><i /><i /></div>}
            {loading.label.trim() && <p>{loading.label}</p>}
          </div>
          <DialogFooter><DialogClose render={<Button type="button" variant="outline" />}>Close preview</DialogClose></DialogFooter>
        </DialogContent>
      </Dialog>
    </SettingsGroup>
  );
}

