import { useRef } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import { Copy, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { createSection, sectionId, sectionLibrary } from "@/data/section-library";
import { estimatedImageStorage } from "@/state/theme-image-budget";
import { useThemeEditor } from "@/state/theme-editor-state";
import type { SectionKind } from "@/types/store-section";
import { SortableList } from "./sortable-list";

export function SectionManager({ onSelect }: { onSelect: (id: string) => void }) {
  const { theme, updateSections } = useThemeEditor();
  const addTrigger = useRef<HTMLButtonElement>(null);

  function add(type: SectionKind) {
    const section = createSection(type);
    updateSections(items => [...items, section]);
    onSelect(section.id);
  }

  return (
    <div className="settings-group">
      <div className="builder-group-heading">
        <h3>Storefront sections</h3>
        <Dialog>
          <DialogTrigger render={<Button ref={addTrigger} type="button" variant="outline" size="sm" />}>
            <Plus size={15} /> Add section
          </DialogTrigger>
          <DialogContent className="builder-library">
            <DialogTitle>Section library</DialogTitle>
            <DialogDescription>Add a section with editable sample content.</DialogDescription>
            <div className="builder-library-options">
              {(Object.keys(sectionLibrary) as SectionKind[]).map(type => {
                const { label, icon: Icon } = sectionLibrary[type];
                return (
                  <DialogClose key={type} render={<Button type="button" variant="outline" onClick={() => add(type)} />}>
                    <Icon aria-hidden="true" />{label}
                  </DialogClose>
                );
              })}
            </div>
          </DialogContent>
        </Dialog>
      </div>
      {estimatedImageStorage(theme) >= 3.5 * 1024 * 1024 && (
        <p className="setting-hint">This draft has several large images and may exceed browser storage. Use smaller images if saving fails.</p>
      )}
      {theme.sections.length === 0 ? <p className="setting-hint">Add a section to start building the storefront.</p> : (
        <SortableList label="Storefront section order" onMove={(from, to) => updateSections(items => {
          const current = items.findIndex(item => item.id === from);
          const target = items.findIndex(item => item.id === to);
          return current < 0 || target < 0 ? items : arrayMove(items, current, target);
        })} entries={theme.sections.map(section => {
          const { label, icon: Icon } = sectionLibrary[section.type];
          const name = section.config.title.trim() || label;

          return {
            id: section.id,
            label: name,
            content: <>
              <button type="button" className="builder-section-select" onClick={() => onSelect(section.id)} aria-label={`Edit ${name}`}>
                <Icon size={14} aria-hidden="true" /><span>{name}</span>
              </button>
              <Button type="button" variant="ghost" size="icon-xs" aria-label={`${section.enabled ? "Hide" : "Show"} ${name}`}
                title={section.enabled ? "Hide section" : "Show section"}
                onClick={() => updateSections(items => items.map(item => item.id === section.id ? { ...item, enabled: !item.enabled } : item))}>
                {section.enabled ? <Eye /> : <EyeOff />}
              </Button>
              <Button type="button" variant="ghost" size="icon-xs" aria-label={`Duplicate ${name}`} title="Duplicate section" onClick={() => {
                const id = sectionId();
                updateSections(items => items.flatMap(item => item.id === section.id ? [item, { ...item, id }] : [item]));
              }}><Copy /></Button>
              <Dialog>
                <DialogTrigger render={<Button type="button" variant="ghost" size="icon-xs" aria-label={`Remove ${name}`} title="Remove section" />}>
                  <Trash2 />
                </DialogTrigger>
                <DialogContent showCloseButton={false} finalFocus={() => addTrigger.current}>
                  <DialogTitle>Remove section?</DialogTitle>
                  <DialogDescription>{name} will be removed from the storefront. You can undo this change.</DialogDescription>
                  <DialogFooter>
                    <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
                    <DialogClose render={<Button type="button" onClick={() => updateSections(items => items.filter(item => item.id !== section.id))} />}>
                      Remove section
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </>,
          };
        })} />
      )}
    </div>
  );
}

