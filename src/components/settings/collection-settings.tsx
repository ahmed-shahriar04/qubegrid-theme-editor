import { arrayMove } from "@dnd-kit/sortable";
import { Copy, Plus, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { sectionId } from "@/data/section-library";
import { SortableList } from "./sortable-list";

export function CollectionSettings<T extends { id: string }>({ noun, items, name, makeItem, onChange, render }: {
  noun: string;
  items: T[];
  name: (item: T) => string;
  makeItem: (id: string) => T;
  onChange: (update: (items: T[]) => T[], discrete?: boolean) => void;
  render: (item: T, change: (update: (current: T) => T, discrete?: boolean) => void) => ReactNode;
}) {
  return (
    <div className="settings-group">
      {items.length > 0 && <SortableList label={`${noun} order`} entries={items.map((item, index) => {
        const label = `${noun} ${index + 1}`;
        return {
          id: item.id,
          label,
          content: <details className="builder-collection-item">
            <summary>{name(item).trim() || label}</summary>
            <div className="settings-group">
              {render(item, (change, discrete = false) => onChange(current => current.map(entry => entry.id === item.id ? change(entry) : entry), discrete))}
              <div className="builder-row-actions">
                <Button type="button" size="sm" variant="outline" onClick={() => {
                  const id = sectionId();
                  onChange(current => current.flatMap(entry => entry.id === item.id ? [entry, { ...entry, id }] : [entry]), true);
                }}><Copy />Duplicate</Button>
                <Button type="button" size="sm" variant="ghost" onClick={() => onChange(current => current.filter(entry => entry.id !== item.id), true)}>
                  <Trash2 />Remove
                </Button>
              </div>
            </div>
          </details>,
        };
      })} onMove={(from, to) => onChange(current => {
        const origin = current.findIndex(item => item.id === from);
        const target = current.findIndex(item => item.id === to);
        return origin < 0 || target < 0 ? current : arrayMove(current, origin, target);
      }, true)} />}
      <Button type="button" variant="outline" onClick={() => {
        const item = makeItem(sectionId());
        onChange(current => [...current, item], true);
      }}><Plus />Add {noun.toLowerCase()}</Button>
    </div>
  );
}

