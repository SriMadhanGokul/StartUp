"use client";
import { useState } from "react";
import { AdminPage } from "@/components/admin";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Btn, DataTable, Field, Pill, TextArea, TextInput, Toggle, toast } from "@/components/ui/primitives";
import { categories } from "@/lib/mock";

const WEBSITES: Record<string, string> = { jewellery: "4,180", fashion: "6,402", restaurant: "3,915", grocery: "1,204", business: "5,830", portfolio: "2,611", realestate: "988", education: "1,470", agency: "1,325", ecommerce: "6,685" };

export default function CategoriesAdmin() {
  const [vis, setVis] = useState<Record<string, boolean>>(Object.fromEntries(categories.map((c) => [c.key, true])));
  const [sel, setSel] = useState("jewellery");
  const c = categories.find((x) => x.key === sel)!;
  const [desc, setDesc] = useState("Online stores for rings, necklaces, bridal and fine jewellery.");
  const [kw, setKw] = useState(["gold", "diamond", "bridal", "rings", "silver", "kundan"]);
  const [newKw, setNewKw] = useState("");
  return (
    <AdminPage title="Category Management" sub="Categories shown during website setup and in the Template Gallery" actions={<Btn variant="pr" icon="plus">New Category</Btn>}>
      <div className="row g16 wrap" style={{ alignItems: "flex-start" }}>
        <div className="f1" style={{ minWidth: 560 }}>
          <DataTable head={["", "Category", "Templates", "Websites", "Default pages", "Visible"]} rows={categories.map((x) => [
            <Icon key="d" name="drag" size={15} color="#C4C1D2" />,
            <button key="n" onClick={() => setSel(x.key)} className="row g10" style={{ background: "none", border: "none", fontWeight: sel === x.key ? 700 : 600 }}><span className="ic2 sm"><Icon name={x.icon as IconName} size={14} /></span>{x.name}</button>,
            <b key="t">{x.count}</b>, WEBSITES[x.key], <span key="p" className="xs mut">Home, About, Shop, Contact +6</span>,
            <Toggle key="v" on={vis[x.key]} onChange={(v) => setVis((s) => ({ ...s, [x.key]: v }))} label={`Show ${x.name}`} />,
          ])} />
        </div>
        <div className="card sect col g12" style={{ width: 340 }}>
          <h2>Edit category</h2>
          <Field label="Name"><TextInput value={c.name} /></Field>
          <Field label="Icon"><div className="row g8"><span className="ic2" style={{ background: "var(--p)", color: "#fff" }}><Icon name={c.icon as IconName} size={16} /></span><span className="ic2 n"><Icon name="star" size={16} /></span><span className="ic2 n"><Icon name="heart" size={16} /></span><span className="ic2 n"><Icon name="plus" size={16} /></span></div></Field>
          <Field label="Description shown to customers"><TextArea value={desc} onChange={setDesc} rows={2} /></Field>
          <Field label="AI matching keywords" hint="Helps AI suggest this category from a business description.">
            <div className="row wrap g6">{kw.map((k) => <button key={k} className="pill p" style={{ border: "none" }} onClick={() => setKw((l) => l.filter((x) => x !== k))}>{k} ×</button>)}</div>
            <form className="row g6" style={{ marginTop: 8 }} onSubmit={(e) => { e.preventDefault(); if (newKw.trim()) { setKw((l) => [...l, newKw.trim()]); setNewKw(""); } }}><TextInput value={newKw} onChange={setNewKw} placeholder="Add keyword" className="f1" style={{ height: 32 }} /><button type="submit" className="btn sm">Add</button></form>
          </Field>
          <Field label="Default pages for new websites"><div className="row wrap g6">{["Home", "About", "Shop", "Product", "Contact", "Gallery", "FAQ", "Blog", "Privacy", "Terms"].map((p) => <Pill key={p}>{p}</Pill>)}</div></Field>
          <Btn variant="pr" style={{ justifyContent: "center" }} onClick={() => toast("Category saved")}>Save Category</Btn>
        </div>
      </div>
    </AdminPage>
  );
}
