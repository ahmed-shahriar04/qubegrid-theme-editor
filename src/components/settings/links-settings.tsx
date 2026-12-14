import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { arrayMove } from "@dnd-kit/sortable";
import { Button } from "@/components/ui/button";
import { sectionId } from "@/data/section-library";
import { previewLink } from "@/lib/theme-values";
import type { NavigationItem } from "@/types/theme";
import { TextSetting } from "./settings-fields";

export function LinksSettings({ items, onChange, itemLabel, validateUrl = previewLink }: {
  items: NavigationItem[];
  onChange: (update: (items: NavigationItem[]) => NavigationItem[]) => void;
  itemLabel: string;
  validateUrl?: (url: string) => unknown;
}) {
  return (
    <>
      {items.map((item, index) => {
        const label = `${itemLabel} ${index + 1}`;
        const change = (key: "label" | "url", value: string) =>
          onChange(current => current.map(entry => entry.id === item.id ? { ...entry, [key]: value } : entry));

        function move(direction: -1 | 1) {
          onChange(current => {
            const from = current.findIndex(entry => entry.id === item.id);
            const to = from + direction;
            return from < 0 || to < 0 || to >= current.length ? current : arrayMove(current, from, to);
          });
        }

        return (
          <fieldset key={item.id} className="builder-link-setting">
            <legend>{label}</legend>
            <TextSetting label="Label" value={item.label} onChange={value => change("label", value)} />
            <TextSetting label="URL" value={item.url} validateUrl={validateUrl} onChange={value => change("url", value)} />
            <div className="builder-row-actions">
              <Button type="button" variant="ghost" size="icon-sm" disabled={index === 0} aria-label={`Move ${label} up`} onClick={() => move(-1)}><ArrowUp /></Button>
              <Button type="button" variant="ghost" size="icon-sm" disabled={index === items.length - 1} aria-label={`Move ${label} down`} onClick={() => move(1)}><ArrowDown /></Button>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove ${label}`}
                onClick={() => onChange(current => current.filter(entry => entry.id !== item.id))}><Trash2 /></Button>
            </div>
          </fieldset>
        );
      })}
      <Button type="button" variant="outline" onClick={() => {
        const entry = { id: sectionId(), label: "", url: "" };
        onChange(current => [...current, entry]);
      }}><Plus />Add {itemLabel.toLowerCase()}</Button>
    </>
  );
}

