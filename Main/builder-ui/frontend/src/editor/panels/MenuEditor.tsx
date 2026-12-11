"use client";
import clsx from "clsx";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Btn, DropMenu, Field, Seg, TextInput, ToggleRow } from "@/components/ui/primitives";
import { SortableList } from "../Sortable";
import { uid } from "../registry";
import { useEditor } from "../store";
import type { MenuItem, SiteDoc } from "../types";

const TYPE_ICON: Record<MenuItem["type"], IconName> = { Page: "file", Collection: "folder", Product: "bag", Blog: "pen", "Web link": "ext" };

function findItem(list: MenuItem[], id: string): { item: MenuItem; parent: MenuItem[]; index: number } | null {
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) return { item: list[i], parent: list, index: i };
    const r = findItem(list[i].children, id);
    if (r) return r;
  }
  return null;
}

/** Left panel: main menu / footer menu with drag to reorder and sub-items (dropdowns). */
export function MenuEditor() {
  const { doc, edit, menuSel, menuTab, set } = useEditor();
  const items = doc.menus[menuTab];
  const mutate = (fn: (list: MenuItem[], d: SiteDoc) => void) => edit((d) => fn(d.menus[menuTab], d));

  const indent = (id: string) => mutate((list) => {
    const f = findItem(list, id);
    if (!f || f.index === 0 || f.parent !== list) return;
    const [m] = list.splice(f.index, 1);
    list[f.index - 1].children.push(...[m, ...m.children.splice(0)]);
  });
  const outdent = (id: string) => mutate((list) => {
    for (let i = 0; i < list.length; i++) {
      const ci = list[i].children.findIndex((c) => c.id === id);
      if (ci >= 0) { const [m] = list[i].children.splice(ci, 1); list.splice(i + 1, 0, m); return; }
    }
  });
  const remove = (id: string) => { mutate((list) => { const f = findItem(list, id); if (f) f.parent.splice(f.index, 1); }); set({ menuSel: null }); };
  const add = () => {
    const id = uid("m");
    mutate((list) => { list.push({ id, label: "New link", type: "Page", target: "Home", newTab: false, highlight: false, children: [] }); });
    set({ menuSel: id });
  };

  const Row = ({ m, child, handle }: { m: MenuItem; child?: boolean; handle: React.HTMLAttributes<HTMLElement> }) => (
    <div className={clsx("row g8")} onClick={() => set({ menuSel: m.id })}
      style={{ height: child ? 34 : 38, padding: "0 8px", marginLeft: child ? 26 : 0, marginBottom: 6, border: `1px solid ${menuSel === m.id ? "var(--p)" : "var(--line)"}`, background: menuSel === m.id ? "var(--p05)" : "#fff", borderRadius: 10, fontSize: 12.5, fontWeight: menuSel === m.id ? 600 : 500, cursor: "pointer" }}>
      <span {...handle} aria-label="Drag to reorder"><Icon name="drag" size={14} color={menuSel === m.id ? "#A78BFA" : "#C4C1D2"} /></span>
      <Icon name={m.label === "Home" ? "home" : TYPE_ICON[m.type]} size={14} color={menuSel === m.id ? "#7C3AED" : "#6E6A85"} />
      <span className="f1" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.label}</span>
      <span className="xs mut2">{m.type}{m.children.length ? ` · ${m.children.length} sub-items` : ""}</span>
      <DropMenu trigger={(open) => <button className="btn sm icon ghost" style={{ width: 22, height: 22 }} aria-label="Item options" onClick={open}><Icon name="moreh" size={13} /></button>} items={[
        child ? { label: "Move out of dropdown", icon: "chevl", onClick: () => outdent(m.id) } : { label: "Make a sub-item", icon: "chevr", onClick: () => indent(m.id) },
        "divider",
        { label: "Remove from menu", icon: "trash", danger: true, onClick: () => remove(m.id) },
      ]} />
    </div>
  );

  return (
    <aside className="lp" style={{ width: 310, overflowY: "auto" }}>
      <div className="lp-h"><div><h2>Menus</h2><div className="xs mut" style={{ marginTop: 2 }}>What visitors see in your header &amp; footer</div></div></div>
      <div><Seg full value={menuTab} onChange={(v) => v === "pages" as string ? set({ panel: "pages" }) : set({ menuTab: v as "main" | "footer", menuSel: null })}
        options={[{ value: "pages" as "main", label: "Pages" }, { value: "main", label: "Main menu" }, { value: "footer", label: "Footer" }]} /></div>
      <div style={{ marginTop: 12 }}>
        <SortableList items={items} onMove={(a, b) => mutate((l) => { const [m] = l.splice(a, 1); l.splice(b, 0, m); })} render={(m, handle) => (
          <div>
            <Row m={m} handle={handle} />
            {m.children.length > 0 && (
              <SortableList items={m.children} onMove={(a, b) => mutate((l) => { const p = l.find((x) => x.id === m.id)!; const [c] = p.children.splice(a, 1); p.children.splice(b, 0, c); })}
                render={(c, h) => <Row m={c} child handle={h} />} />
            )}
          </div>
        )} />
      </div>
      <button className="addsec" onClick={add}><Icon name="plus" size={15} />Add menu item</button>
      <div className="tipcard" style={{ marginTop: 16 }}><Icon name="drag" size={15} color="#7C3AED" /><div className="xs mut" style={{ lineHeight: 1.45 }}>Drag to change the order. Use “Make a sub-item” on a link to put it in the dropdown of the link above it.</div></div>
    </aside>
  );
}

/** Right panel for the selected menu item. */
export function MenuItemSettings() {
  const { doc, edit, menuSel, menuTab, set } = useEditor();
  const f = menuSel ? findItem(doc.menus[menuTab], menuSel) : null;
  const up = (fn: (m: MenuItem) => void) => edit((d) => { const r = findItem(d.menus[menuTab], menuSel!); if (r) fn(r.item); });
  const targets: Record<MenuItem["type"], string[]> = {
    Page: doc.pages.filter((p) => p.kind === "static").map((p) => p.name),
    Collection: ["Engagement Rings", "Bridal Edit", "Everyday Earrings", "Heritage Necklaces"],
    Product: ["Aria Solitaire Ring", "Pearl Drop Earrings", "Twin Kada Bangles"],
    Blog: ["Blog"],
    "Web link": [],
  };
  return (
    <aside className="rp">
      {!f ? (
        <div className="col" style={{ padding: 24, gap: 10, alignItems: "center", textAlign: "center" }}><span className="ic2"><Icon name="menu" size={17} /></span><div className="b">Pick a menu item</div><div className="sm mut">Select a link on the left to change its label, where it goes, or how it looks.</div>
          <div className="divider" style={{ width: "100%", margin: "10px 0" }} />
          <Field label="Menu style"><Seg full value={doc.menus.style} onChange={(v) => edit((d) => { d.menus.style = v; })} options={[{ value: "centred", label: "Centred" }, { value: "left", label: "Left" }, { value: "burger", label: "Burger" }]} /></Field>
        </div>
      ) : (
        <>
          <div className="rp-h"><div className="row g8"><span className="si big"><Icon name={TYPE_ICON[f.item.type]} size={16} /></span><div><div className="b md">{f.item.label}</div><div className="xs mut">Menu item</div></div></div>
            <Btn variant="ghost" size="sm" iconOnly icon="trash" tip="Remove" onClick={() => { edit((d) => { const r = findItem(d.menus[menuTab], f.item.id); if (r) r.parent.splice(r.index, 1); }); set({ menuSel: null }); }} /></div>
          <div className="rp-b" style={{ overflowY: "auto" }}>
            <Field label="Label shown in menu"><TextInput value={f.item.label} onChange={(v) => up((m) => { m.label = v; })} /></Field>
            <Field label="Links to">
              <Seg full value={f.item.type} onChange={(v) => up((m) => { m.type = v; m.target = targets[v][0] ?? "https://"; })} options={(["Page", "Collection", "Product", "Web link"] as const).map((t) => ({ value: t, label: t }))} />
              <div style={{ marginTop: 8 }}>
                {f.item.type === "Web link" ? <TextInput icon="link" value={f.item.target} onChange={(v) => up((m) => { m.target = v; })} />
                  : <label className="inp"><Icon name={TYPE_ICON[f.item.type]} size={14} color="#7C3AED" /><select value={f.item.target} onChange={(e) => up((m) => { m.target = e.target.value; })}>{targets[f.item.type].map((t) => <option key={t}>{t}</option>)}</select></label>}
              </div>
            </Field>
            {f.parent === doc.menus[menuTab] && <ToggleRow title="Show dropdown" desc={`${f.item.children.length} sub-items`} on={f.item.children.length > 0} />}
            <ToggleRow title="Open in a new tab" on={f.item.newTab} onChange={(v) => up((m) => { m.newTab = v; })} />
            <ToggleRow title="Highlight as button" desc="e.g. “Book now”" on={f.item.highlight} onChange={(v) => up((m) => { m.highlight = v; })} />
            <div className="divider" />
            <Field label="Menu style"><Seg full value={doc.menus.style} onChange={(v) => edit((d) => { d.menus.style = v; })} options={[{ value: "centred", label: "Centred" }, { value: "left", label: "Left" }, { value: "burger", label: "Burger" }]} /></Field>
          </div>
        </>
      )}
    </aside>
  );
}
