"use client";
import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { produce } from "immer";
import { seedDoc } from "./seed";
import { makeSection, uid } from "./registry";
import type { BlockType, Device, MenuItem, Page, Section, SiteDoc } from "./types";

export type Panel = "home" | "pages" | "menus" | "sections" | "design" | "widgets" | "products" | "media" | "settings";
export type RightTab = "content" | "style" | "advanced";

type EditorState = {
  doc: SiteDoc;
  past: SiteDoc[];
  future: SiteDoc[];
  pageId: string;
  selectedId: string | null;
  device: Device;
  zoom: "fit" | 50 | 75 | 100;
  panel: Panel;
  rightTab: RightTab;
  aiOpen: boolean;
  libraryOpen: boolean;
  addPageOpen: boolean;
  publishStep: null | "confirm" | "publishing" | "done";
  saving: "saved" | "saving";
  savedAt: number;
  menuSel: string | null;
  menuTab: "main" | "footer";

  set: (p: Partial<EditorState>) => void;
  /** Every content change goes through `edit` so it is undoable and autosaved. */
  edit: (fn: (d: SiteDoc) => void) => void;
  undo: () => void;
  redo: () => void;

  page: () => Page;
  selected: () => Section | undefined;
  selectPage: (id: string) => void;
  select: (id: string | null) => void;
  updateSection: (id: string, fn: (s: Section) => void) => void;
  moveSection: (id: string, dir: -1 | 1) => void;
  reorderSections: (from: number, to: number) => void;
  duplicateSection: (id: string) => void;
  removeSection: (id: string) => void;
  addSection: (type: BlockType) => void;
  addPage: (p: Pick<Page, "name" | "path" | "inMenu" | "inFooter" | "icon">, sections: BlockType[]) => void;
  reset: () => void;
};

let saveTimer: ReturnType<typeof setTimeout> | undefined;

const findSec = (d: SiteDoc, pageId: string, id: string) => d.pages.find((p) => p.id === pageId)?.sections.find((s) => s.id === id);

export const useEditor = create<EditorState>()(
  persist(
    (set, get) => ({
      doc: seedDoc(),
      past: [],
      future: [],
      pageId: "home",
      selectedId: null,
      device: "desktop",
      zoom: "fit",
      panel: "sections",
      rightTab: "content",
      aiOpen: false,
      libraryOpen: false,
      addPageOpen: false,
      publishStep: null,
      saving: "saved",
      savedAt: Date.now(),
      menuSel: null,
      menuTab: "main",

      set: (p) => set(p),
      edit: (fn) => {
        const prev = get().doc;
        const next = produce(prev, fn);
        if (next === prev) return;
        set((s) => ({ doc: next, past: [...s.past.slice(-99), prev], future: [], saving: "saving" }));
        clearTimeout(saveTimer);
        // TODO(api): replace with a debounced PATCH /websites/:id/draft
        saveTimer = setTimeout(() => set({ saving: "saved", savedAt: Date.now() }), 1200);
      },
      undo: () => {
        const { past, doc, future } = get();
        if (!past.length) return;
        set({ doc: past[past.length - 1], past: past.slice(0, -1), future: [doc, ...future] });
      },
      redo: () => {
        const { past, doc, future } = get();
        if (!future.length) return;
        set({ doc: future[0], future: future.slice(1), past: [...past, doc] });
      },

      page: () => get().doc.pages.find((p) => p.id === get().pageId) ?? get().doc.pages[0],
      selected: () => get().page().sections.find((s) => s.id === get().selectedId),
      selectPage: (id) => set({ pageId: id, selectedId: null }),
      select: (id) => set({ selectedId: id, ...(id ? {} : { rightTab: "content" as RightTab }) }),
      updateSection: (id, fn) => get().edit((d) => { const s = findSec(d, get().pageId, id); if (s) fn(s); }),
      moveSection: (id, dir) => get().edit((d) => {
        const secs = d.pages.find((p) => p.id === get().pageId)!.sections;
        const i = secs.findIndex((s) => s.id === id);
        const j = i + dir;
        if (i < 0 || j < 0 || j >= secs.length) return;
        [secs[i], secs[j]] = [secs[j], secs[i]];
      }),
      reorderSections: (from, to) => get().edit((d) => {
        const secs = d.pages.find((p) => p.id === get().pageId)!.sections;
        const [m] = secs.splice(from, 1);
        secs.splice(to, 0, m);
      }),
      duplicateSection: (id) => {
        const copyId = uid();
        get().edit((d) => {
          const secs = d.pages.find((p) => p.id === get().pageId)!.sections;
          const i = secs.findIndex((s) => s.id === id);
          if (i >= 0) secs.splice(i + 1, 0, { ...structuredClone(secs[i]), id: copyId, name: secs[i].name + " (copy)" });
        });
        set({ selectedId: copyId });
      },
      removeSection: (id) => {
        get().edit((d) => {
          const p = d.pages.find((p) => p.id === get().pageId)!;
          p.sections = p.sections.filter((s) => s.id !== id);
        });
        if (get().selectedId === id) set({ selectedId: null });
      },
      addSection: (type) => {
        const sec = makeSection(type);
        get().edit((d) => {
          const secs = d.pages.find((p) => p.id === get().pageId)!.sections;
          const sel = secs.findIndex((s) => s.id === get().selectedId);
          const footer = secs.findIndex((s) => s.type === "footer");
          const at = sel >= 0 ? sel + 1 : footer >= 0 ? footer : secs.length;
          secs.splice(at, 0, sec);
        });
        set({ selectedId: sec.id, libraryOpen: false, panel: "sections" });
      },
      addPage: (p, sections) => {
        const id = uid("p");
        get().edit((d) => {
          d.pages.splice(d.pages.filter((x) => x.kind === "static").length, 0, {
            id, ...p, status: "draft", showOnSite: true, kind: "static",
            seoTitle: `${p.name} – Ivy & Gold Jewellery`, seoDescription: "",
            sections: [makeSection("header"), ...sections.map((t) => makeSection(t)), makeSection("footer")],
          });
          if (p.inMenu) d.menus.main.push({ id: uid("m"), label: p.name, type: "Page", target: p.name, newTab: false, highlight: false, children: [] } satisfies MenuItem);
        });
        set({ pageId: id, selectedId: null, addPageOpen: false });
      },
      reset: () => set({ doc: seedDoc(), past: [], future: [], pageId: "home", selectedId: null }),
    }),
    // Draft is kept in the browser so a refresh never loses work (until the API exists).
    { name: "lumora-editor", version: 1, partialize: (s) => ({ doc: s.doc }) },
  ),
);

/** True once the saved draft has been loaded from the browser. */
export function useHydrated() {
  return useSyncExternalStore((cb) => useEditor.persist.onFinishHydration(cb), () => useEditor.persist.hasHydrated(), () => false);
}

/** Current time, refreshed every `ms` (for "saved 10 seconds ago" labels). */
export function useNow(ms = 5000) {
  return useSyncExternalStore(
    (cb) => { const t = setInterval(cb, ms); return () => clearInterval(t); },
    () => Math.floor(Date.now() / ms) * ms,
    () => 0,
  );
}
