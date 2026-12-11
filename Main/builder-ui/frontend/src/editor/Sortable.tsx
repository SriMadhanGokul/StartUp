"use client";
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

/** Vertical drag-and-drop list (mouse + keyboard). `children` receives drag-handle props. */
export function SortableList<T extends { id: string }>({ items, onMove, render }: {
  items: T[];
  onMove: (from: number, to: number) => void;
  render: (item: T, handle: React.HTMLAttributes<HTMLElement>, dragging: boolean) => React.ReactNode;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const end = (e: DragEndEvent) => {
    if (!e.over || e.active.id === e.over.id) return;
    const from = items.findIndex((i) => i.id === e.active.id);
    const to = items.findIndex((i) => i.id === e.over!.id);
    if (from >= 0 && to >= 0) onMove(from, to);
  };
  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={end}>
      <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
        {items.map((it) => <Row key={it.id} id={it.id}>{(h, d) => render(it, h, d)}</Row>)}
      </SortableContext>
    </DndContext>
  );
}

function Row({ id, children }: { id: string; children: (h: React.HTMLAttributes<HTMLElement>, dragging: boolean) => React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition, zIndex: isDragging ? 5 : undefined, position: "relative" }}>
      {children({ ...attributes, ...listeners, style: { cursor: "grab", display: "inline-flex" } }, isDragging)}
    </div>
  );
}
