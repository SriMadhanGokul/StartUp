"use client";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Btn, ConfirmDialog, Field, PageHead, Seg, TextArea, TextInput, toast } from "@/components/ui/primitives";
import { media as seed } from "@/lib/mock";

const FOLDERS = [["image", "All media", 186], ["folder", "Products", 94], ["folder", "Heritage Edit", 28], ["folder", "Banners", 16], ["folder", "Team & Atelier", 22], ["folder", "Blog", 26]] as const;

export default function MediaPage() {
  const [items, setItems] = useState(seed);
  const [sel, setSel] = useState(seed[0].id);
  const [folder, setFolder] = useState("Products");
  const [q, setQ] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [alt, setAlt] = useState("Diamond solitaire ring in 18k yellow gold on a cream background");
  const [del, setDel] = useState(false);
  const m = items.find((x) => x.id === sel);
  const shown = items.filter((x) => x.name.includes(q.toLowerCase()));
  return (
    <>
      <TopBar title="Media Library" />
      <div className="row f1" style={{ minHeight: 0, alignItems: "stretch" }}>
        <div className="content col g16 f1">
          <PageHead title="Media Library" sub="186 files · 3.2 GB used of 10 GB" actions={<><TextInput icon="search" value={q} onChange={setQ} placeholder="Search photos" style={{ width: 220 }} /><Seg value={view} onChange={setView} options={[{ value: "grid", label: "", icon: "grid" }, { value: "list", label: "", icon: "list" }]} /><Btn variant="pr" icon="upload" onClick={() => toast("Choose photos to upload")}>Upload</Btn></>} />
          <div className="row g16" style={{ alignItems: "flex-start" }}>
            <div className="col g4" style={{ width: 180, background: "#F5F3FA", borderRadius: 14, padding: 8, flex: "none" }}>
              {FOLDERS.map(([ic, n, c]) => (
                <button key={n} onClick={() => setFolder(n)} className="row g8" style={{ height: 32, padding: "0 10px", borderRadius: 8, fontWeight: folder === n ? 600 : 500, fontSize: 12.5, background: folder === n ? "#fff" : "transparent", border: folder === n ? "1px solid var(--line)" : "1px solid transparent", textAlign: "left" }}>
                  <Icon name={ic} size={15} color={folder === n ? "#7C3AED" : undefined} />{n}<span className="xs mut2" style={{ marginLeft: "auto" }}>{c}</span>
                </button>
              ))}
              <button className="row g8 xs b" style={{ height: 32, padding: "0 10px", color: "var(--p6)", background: "none", border: "none" }}><Icon name="plus" size={15} />New folder</button>
            </div>
            <div className="f1 col g12">
              <label className="row g14" style={{ border: "1.5px dashed var(--p3)", background: "var(--p05)", borderRadius: 14, padding: 14, gap: 14, cursor: "pointer" }}>
                <span className="ic2" style={{ background: "#fff", boxShadow: "var(--sh)" }}><Icon name="upload" size={18} /></span>
                <div className="f1"><div className="b">Drag photos here or <span style={{ color: "var(--p6)" }}>browse</span></div><div className="xs mut">JPG, PNG or WEBP up to 20 MB. We automatically resize them for fast loading.</div></div>
                <input type="file" multiple accept="image/*" style={{ display: "none" }} onChange={(e) => e.target.files?.length && toast(`${e.target.files.length} photo(s) uploading…`)} />
                <Btn size="sm" variant="ai" icon="sparkles">Find free stock photos</Btn>
              </label>
              <div style={{ display: "grid", gridTemplateColumns: view === "grid" ? "repeat(auto-fill,minmax(150px,1fr))" : "1fr", gap: 12 }}>
                {shown.map((x) => (
                  <button key={x.id} onClick={() => setSel(x.id)} className="card" style={{ padding: 0, overflow: "hidden", textAlign: "left", boxShadow: sel === x.id ? "0 0 0 2px var(--p)" : undefined, display: view === "list" ? "flex" : "block", alignItems: "center", gap: 12 }}>
                    <Jewel kind={x.kind} tone={x.tone} size={view === "grid" ? 70 : 30} style={{ height: view === "grid" ? 112 : 48, width: view === "grid" ? "auto" : 64 }} />
                    <div style={{ padding: "7px 9px", fontSize: 11.5 }}><b style={{ display: "block", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.name}</b><span className="mut">{x.size}</span></div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        {m && (
          <aside className="col g12" style={{ width: 300, background: "#fff", borderLeft: "1px solid var(--line)", padding: 18 }}>
            <div className="row sb"><h2>File details</h2></div>
            <Jewel kind={m.kind} tone={m.tone} size={130} style={{ height: 170, borderRadius: 12 }} />
            <div><div className="b">{m.name}</div><div className="xs mut">Uploaded 3 Nov 2026</div></div>
            <div className="col g4 sm"><div className="row sb"><span className="mut">Size</span>{m.size}</div><div className="row sb"><span className="mut">Dimensions</span>2400 × 2400</div><div className="row sb"><span className="mut">Used on</span><b style={{ color: "var(--p6)" }}>3 pages</b></div></div>
            <Field label="Image description" hint="Helps Google and visually impaired visitors understand the photo."><TextArea value={alt} onChange={setAlt} /></Field>
            <Btn size="sm" variant="ai" icon="sparkles" style={{ alignSelf: "flex-start" }} onClick={() => setAlt(`${m.name.replace(/[-.]|jpg/g, " ").trim()} handcrafted in gold, photographed on a soft background`)}>Suggest description</Btn>
            <div className="f1" />
            <div className="row g8"><Btn className="f1" icon="download" style={{ justifyContent: "center" }}>Download</Btn><Btn className="f1" icon="trash" style={{ justifyContent: "center", color: "var(--err)" }} onClick={() => setDel(true)}>Delete</Btn></div>
          </aside>
        )}
      </div>
      <ConfirmDialog open={del} title="Delete this photo?" desc="It’s used on 3 pages. Those spots will show an empty placeholder until you pick another photo." onConfirm={() => { setItems((l) => l.filter((x) => x.id !== sel)); setSel(items[1]?.id); toast("Photo deleted"); }} onClose={() => setDel(false)} />
    </>
  );
}
