"use client";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Btn, Checkbox, ConfirmDialog, DataTable, Field, PageHead, Pill, Seg, TextArea, TextInput, ToggleRow, toast } from "@/components/ui/primitives";
import { inr, products as seed, type Product } from "@/lib/mock";

const blank = (): Product => ({ id: `p${Date.now()}`, name: "", sku: "", category: "Rings", price: 0, stock: 0, visible: true, featured: false, kind: "ring", tone: "a", description: "" });

export default function ProductsPage() {
  const [list, setList] = useState<Product[]>(seed);
  const [tab, setTab] = useState<"all" | "in" | "low" | "hidden">("all");
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState<Product | null>(null);
  const [del, setDel] = useState<Product | null>(null);
  const [checked, setChecked] = useState<string[]>([]);

  const shown = list.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) && (tab === "all" || (tab === "in" && p.stock > 0) || (tab === "low" && p.stock > 0 && p.stock < 5) || (tab === "hidden" && !p.visible)));
  const save = () => {
    if (!edit) return;
    if (!edit.name.trim()) { toast("Please add a product name"); return; }
    setList((l) => (l.some((p) => p.id === edit.id) ? l.map((p) => (p.id === edit.id ? edit : p)) : [edit, ...l]));
    toast("Product saved. Your Shop page is updated");
    setEdit(null);
  };

  return (
    <>
      <TopBar title="Products" />
      <div className="content col g12" style={{ position: "relative" }}>
        <PageHead title="Products" sub={`${list.length} products · shown on your Shop and Product pages automatically`}
          actions={<><Btn icon="upload" onClick={() => toast("Choose a spreadsheet to import")}>Import</Btn><Btn variant="pr" icon="plus" onClick={() => setEdit(blank())}>Add Product</Btn></>} />
        {list.length === 0 ? <EmptyProducts onAdd={() => setEdit(blank())} /> : (
          <>
            <div className="row g8 wrap">
              <Seg value={tab} onChange={setTab} options={[{ value: "all", label: `All ${list.length}` }, { value: "in", label: `In stock ${list.filter((p) => p.stock > 0).length}` }, { value: "low", label: `Low stock ${list.filter((p) => p.stock > 0 && p.stock < 5).length}` }, { value: "hidden", label: `Hidden ${list.filter((p) => !p.visible).length}` }]} />
              <div className="f1" />
              {checked.length > 0 && <Btn size="sm" icon="eyeoff" onClick={() => { setList((l) => l.map((p) => (checked.includes(p.id) ? { ...p, visible: false } : p))); setChecked([]); toast(`${checked.length} products hidden`); }}>Hide {checked.length}</Btn>}
              <TextInput icon="search" value={q} onChange={setQ} placeholder="Search products" style={{ width: 220 }} />
              <Btn icon="filter">Category</Btn>
            </div>
            <DataTable head={[<Checkbox key="c" on={checked.length === shown.length && shown.length > 0} onChange={(v) => setChecked(v ? shown.map((p) => p.id) : [])} />, "Product", "Category", "Price", "Stock", "Status", ""]}
              rows={shown.map((p) => [
                <Checkbox key="c" on={checked.includes(p.id)} onChange={(v) => setChecked((c) => (v ? [...c, p.id] : c.filter((x) => x !== p.id)))} />,
                <button key="n" className="row g10" style={{ background: "none", border: "none", textAlign: "left" }} onClick={() => setEdit({ ...p })}>
                  <Jewel kind={p.kind} tone={p.tone} size={30} style={{ width: 38, height: 38, borderRadius: 8, border: "1px solid var(--line)" }} />
                  <div><div className="b">{p.name}</div><div className="xs mut">SKU {p.sku}</div></div>{p.featured && <Icon name="star" size={13} color="#F59E0B" />}
                </button>,
                p.category,
                <span key="pr"><b>{inr(p.salePrice ?? p.price)}</b> {p.salePrice && <span className="xs mut" style={{ textDecoration: "line-through" }}>{inr(p.price)}</span>}</span>,
                <span key="s" className="row g6" style={{ color: p.stock === 0 ? "var(--err)" : p.stock < 5 ? "var(--warn)" : undefined }}><span className="dot" style={{ color: p.stock === 0 ? "var(--err)" : p.stock < 5 ? "var(--warn)" : "var(--ok)" }} />{p.stock === 0 ? "Out of stock" : p.stock < 5 ? `Only ${p.stock} left` : `${p.stock} in stock`}</span>,
                p.visible ? <Pill key="v" tone="ok">Visible</Pill> : <Pill key="v">Hidden</Pill>,
                <Btn key="e" size="sm" variant="ghost" iconOnly icon="pen" tip="Edit" onClick={() => setEdit({ ...p })} />,
              ])} />
            {!shown.length && <div className="mut" style={{ textAlign: "center", padding: 20 }}>No products match. Try another search.</div>}
          </>
        )}
      </div>

      {edit && (
        <div className="overlay" style={{ justifyContent: "flex-end", alignItems: "stretch", background: "rgba(22,18,43,.18)", backdropFilter: "none" }} onMouseDown={() => setEdit(null)}>
          <aside onMouseDown={(e) => e.stopPropagation()} style={{ width: 440, background: "#fff", boxShadow: "-20px 0 50px rgba(40,20,90,.12)", display: "flex", flexDirection: "column" }}>
            <div className="row sb" style={{ padding: "16px 20px", borderBottom: "1px solid var(--line)" }}><div><div className="xs mut">{list.some((p) => p.id === edit.id) ? "Edit product" : "New product"}</div><h2 style={{ fontSize: 16 }}>{edit.name || "Untitled product"}</h2></div><Btn variant="ghost" size="sm" iconOnly icon="x" tip="Close" onClick={() => setEdit(null)} /></div>
            <div className="col g12 f1" style={{ padding: "16px 20px", overflowY: "auto", gap: 13 }}>
              <Field label={<>Photos <span className="xs mut" style={{ fontWeight: 500 }}>· first photo is the cover</span></>}>
                <div className="row g8"><Jewel kind={edit.kind} tone={edit.tone} size={60} style={{ width: 84, height: 84, borderRadius: 10, outline: "2px solid var(--p)", outlineOffset: 2 }} /><Jewel kind={edit.kind} tone="e" size={40} style={{ width: 60, height: 60, borderRadius: 10 }} /><button className="thumb add" style={{ width: 60, height: 60, background: "#fff" }} aria-label="Upload photo" onClick={() => toast("Choose photos to upload")}><Icon name="upload" size={16} /></button></div>
              </Field>
              <Field label="Product name"><TextInput value={edit.name} onChange={(v) => setEdit({ ...edit, name: v })} placeholder="e.g. Rose Gold Band" /></Field>
              <Field label="Description" right={<button className="row g4 xs b" style={{ color: "var(--p6)", background: "none", border: "none" }} onClick={() => setEdit({ ...edit, description: `${edit.name || "This piece"} is handcrafted in 22k gold by our Jaipur artisans, with a BIS hallmark and lifetime exchange.` })}><Icon name="sparkles" size={12} />Write with AI</button>}>
                <TextArea value={edit.description} onChange={(v) => setEdit({ ...edit, description: v })} />
              </Field>
              <div className="frow"><Field label="Price"><TextInput prefix="₹" value={String(edit.price || "")} onChange={(v) => setEdit({ ...edit, price: +v.replace(/\D/g, "") })} /></Field><Field label="Sale price"><TextInput prefix="₹" value={String(edit.salePrice ?? "")} onChange={(v) => setEdit({ ...edit, salePrice: v ? +v.replace(/\D/g, "") : undefined })} /></Field></div>
              <div className="frow">
                <Field label="Category"><label className="inp"><select value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })}>{["Rings", "Earrings", "Bangles", "Necklaces"].map((c) => <option key={c}>{c}</option>)}</select></label></Field>
                <Field label="SKU"><TextInput value={edit.sku} onChange={(v) => setEdit({ ...edit, sku: v })} /></Field>
                <div style={{ maxWidth: 90 }}><Field label="Stock"><TextInput value={String(edit.stock)} onChange={(v) => setEdit({ ...edit, stock: +v.replace(/\D/g, "") || 0 })} /></Field></div>
              </div>
              <Field label={<>Ring size <span className="xs mut" style={{ fontWeight: 500 }}>· variant</span></>}>
                <div className="row g6 wrap">{["10", "12", "14", "16", "18"].map((z) => { const on = edit.sizes?.includes(z); return <button key={z} onClick={() => setEdit({ ...edit, sizes: on ? edit.sizes!.filter((x) => x !== z) : [...(edit.sizes ?? []), z] })} className="btn sm" style={on ? { borderColor: "var(--p)", background: "var(--p05)", color: "var(--p6)" } : undefined}>{z}</button>; })}</div>
              </Field>
              <ToggleRow title="Available to buy" desc="Customers can add it to their cart" on={edit.visible} onChange={(v) => setEdit({ ...edit, visible: v })} />
              <ToggleRow title="Featured product" desc="Show on your Home page" on={edit.featured} onChange={(v) => setEdit({ ...edit, featured: v })} />
            </div>
            <div className="row sb" style={{ padding: "12px 20px", borderTop: "1px solid var(--line)" }}>
              <Btn variant="ghost" icon="trash" style={{ color: "var(--err)" }} onClick={() => setDel(edit)}>Delete</Btn>
              <div className="row g8"><Btn onClick={() => setEdit(null)}>Cancel</Btn><Btn variant="pr" icon="check" onClick={save}>Save Product</Btn></div>
            </div>
          </aside>
        </div>
      )}
      <ConfirmDialog open={!!del} title={`Delete “${del?.name}”?`} desc="It will be removed from your Shop page. This can’t be undone." onConfirm={() => { setList((l) => l.filter((p) => p.id !== del!.id)); setEdit(null); toast("Product deleted"); }} onClose={() => setDel(null)} />
    </>
  );
}

function EmptyProducts({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="card col" style={{ alignItems: "center", padding: "44px 40px 36px", textAlign: "center" }}>
      <h1 style={{ fontSize: 24 }}>Add your first product</h1>
      <div className="mut md" style={{ maxWidth: 520, lineHeight: 1.55, marginTop: 6 }}>Add photos, a price and a short description. Your Shop page fills itself in, and every product gets its own page.</div>
      <div className="row g16 wrap" style={{ marginTop: 26, maxWidth: 900, textAlign: "left" }}>
        <div className="card col g8 f1" style={{ padding: 18, borderColor: "var(--p3)" }}><span className="ic2" style={{ background: "var(--p)", color: "#fff" }}><Icon name="plus" size={17} /></span><div className="b md">Add one by one</div><div className="sm mut">Best for a few products.</div><Btn size="sm" variant="pr" onClick={onAdd}>Add Product</Btn></div>
        <div className="card col g8 f1" style={{ padding: 18 }}><span className="ic2"><Icon name="sparkles" size={17} /></span><div className="b md">Add from photos with AI</div><div className="sm mut">AI writes names and descriptions for you to check.</div><Btn size="sm" variant="ai" icon="upload">Upload photos</Btn></div>
        <div className="card col g8 f1" style={{ padding: 18 }}><span className="ic2 n"><Icon name="file" size={17} /></span><div className="b md">Import a spreadsheet</div><div className="sm mut">Bring everything in at once.</div><Btn size="sm" icon="download">Get the template</Btn></div>
      </div>
    </div>
  );
}
