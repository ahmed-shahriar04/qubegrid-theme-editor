import { previewLink } from "@/lib/theme-values";
import type { SectionAction, SectionCopy } from "@/types/store-section";
import { SettingsForm } from "./settings-form";

export function CopyFields({ copy, onChange }: { copy: SectionCopy; onChange: (patch: Partial<SectionCopy>) => void }) {
  return <SettingsForm fields={[
    { type: "text", label: "Heading", value: copy.title, onChange: title => onChange({ title }) },
    { type: "textarea", label: "Description", value: copy.description, onChange: description => onChange({ description }) },
  ]} />;
}

export function ActionFields({ action, onChange }: { action: SectionAction; onChange: (patch: Partial<SectionAction>) => void }) {
  return <SettingsForm fields={[
    { type: "text", label: "Button label", value: action.button, onChange: button => onChange({ button }) },
    { type: "url", label: "Button URL", value: action.buttonUrl, validateUrl: previewLink, onChange: buttonUrl => onChange({ buttonUrl }) },
  ]} />;
}

