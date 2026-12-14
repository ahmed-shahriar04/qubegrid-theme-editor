import { useId, type ReactNode } from "react";
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useReducedMotion } from "framer-motion";
import { GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SortableEntry {
  id: string;
  label: string;
  content: ReactNode;
}

function SortableRow({ entry }: { entry: SortableEntry }) {
  const reducedMotion = useReducedMotion();
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: entry.id,
    transition: reducedMotion ? null : { duration: 180, easing: "ease" },
  });

  return (
    <li ref={setNodeRef} className="section-order-item" data-dragging={isDragging || undefined}
      style={{ transform: CSS.Translate.toString(transform), transition: reducedMotion ? undefined : transition }}>
      <Button {...attributes} {...listeners} ref={setActivatorNodeRef} type="button" variant="ghost" size="icon-sm"
        className="section-order-handle" aria-label={`Reorder ${entry.label}`}>
        <GripVertical size={16} aria-hidden="true" />
      </Button>
      {entry.content}
    </li>
  );
}

export function SortableList({ label, entries, onMove }: {
  label: string;
  entries: SortableEntry[];
  onMove: (from: string, to: string) => void;
}) {
  const id = useId();
  const order = entries.map(entry => entry.id);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  return (
    <DndContext id={id} sensors={sensors} collisionDetection={closestCenter}
      onDragEnd={({ active, over }) => {
        if (over && active.id !== over.id) onMove(String(active.id), String(over.id));
      }}
      accessibility={{
        screenReaderInstructions: {
          draggable: "Press Space to pick up an item. Use arrow keys to move it. Press Space to drop or Escape to cancel.",
        },
        announcements: {
          onDragStart: ({ active }) => `Picked up ${entries.find(entry => entry.id === active.id)?.label ?? "item"}.`,
          onDragOver: ({ over }) => over ? `Position ${order.indexOf(String(over.id)) + 1} of ${order.length}.` : "Outside the list.",
          onDragEnd: ({ over }) => over ? `Dropped at position ${order.indexOf(String(over.id)) + 1}.` : "Order unchanged.",
          onDragCancel: () => "Reordering cancelled.",
        },
      }}>
      <SortableContext items={order} strategy={verticalListSortingStrategy}>
        <ol className="section-order-list" aria-label={label}>
          {entries.map(entry => <SortableRow key={entry.id} entry={entry} />)}
        </ol>
      </SortableContext>
    </DndContext>
  );
}

