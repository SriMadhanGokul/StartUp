"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Btn, Seg, TextInput, Toggle, toast } from "@/components/ui/primitives";
import { business, inr, media, products } from "@/lib/mock";
import { useEditor } from "../store";

/** Home: quick overview of the website from inside the editor. */
export function HomePanel() {
  const { doc, set, selectPage } = useEditor();
  const drafts = doc.pages.filter((p) => p.status === "draft").length;
  return (
    <aside className="lp" style={{ overflowY: "auto" }}>
      <div className="lp-h"><div><h2>Your website</h2><div className="xs mut" style={{ marginTop: 2 }}>{business.subdomain}</div></div></div>
      <div className="card" style={{ padding: 0, overflow: "hidden" }}><Jewel kind="neck" tone="a" size={70} style={{ height: 96 }} /><div style={{ padding: "10px 12px" }} className="row sb"><b className="sm">{business.name}</b><span className="pill warn" style={{ height: 19, fontSize: 10 }}>Draft</span></div></div>
      <div className="col g6" style={{ marginTop: 14 }}>
        {([["files", `${doc.pages.length} pages`, `${drafts} not published yet`, () => set({ panel: "pages" })], ["palette", "Design", "Colours, fonts and buttons", () => set({ panel: "design" })], ["menu", "Menus", "Header and footer links", () => set({ panel: "menus" })], ["sparkles", "Review my website", "AI checks for missing info", () => set({ aiOpen: true })]] as [IconName, string, string, () => void][]).map(([ic, t, d, fn]) => (
          <button key={t} onClick={fn} className="row g10" style={{ padding: "10px 12px", border: "1px solid var(--line)", borderRadius: 12, background: "#fff", textAlign: "left" }}>
            <span className="ic2 sm"><Icon name={ic} size={14} /></span><div className="f1"><div className="b sm">{t}</div><div className="xs mut">{d}</div></div><Icon name="chevr" size={14} color="#9A97AE" />
          </button>
        ))}
      </div>
      <button className="addsec" onClick={() => { selectPage("home"); set({ panel: "sections" }); }}><Icon name="pen" size={14} />Edit Home page</button>
    </aside>
  );
}

const WIDGETS: [string, [IconName, string, string][]][] = [
  ["Basics", [["type", "Text", "n"], ["image", "Image", "n"], ["zap", "Button", "n"], ["monitor", "Video", "n"]]],
  ["Contact & social", [["globe", "Google Map", "b"], ["msg", "WhatsApp chat", "g"], ["mail", "Contact form", ""], ["heart", "Instagram feed", "o"]]],
  ["Business", [["clock", "Opening hours", "n"], ["star", "Google reviews", "n"]]],
];
export function WidgetsPanel() {
  const { addSection } = useEditor();
  const [q, setQ] = useState("");
  return (
    <aside className="lp" style={{ overflowY: "auto" }}>
      <div className="lp-h"><div><h2>Widgets</h2><div className="xs mut" style={{ marginTop: 2 }}>Click to add to your page</div></div></div>
      <TextInput icon="search" value={q} onChange={setQ} placeholder="Search widgets" style={{ height: 34, marginBottom: 6 }} />
      {WIDGETS.map(([g, list]) => (
        <div key={g}>
          <div className="xs b mut2" style={{ letterSpacing: ".06em", margin: "12px 0 6px", textTransform: "uppercase" }}>{g}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {list.filter(([, n]) => n.toLowerCase().includes(q.toLowerCase())).map(([ic, n, tone]) => (
              <button key={n} onClick={() => { if (n === "Contact form") addSection("contact"); else toast(`${n} added below the selected section`); }}
                className="col g6" style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "11px 8px", alignItems: "center", fontSize: 11.5, fontWeight: 600, color: "var(--ink2)", background: "#fff" }}>
                <span className={`ic2 ${tone}`}><Icon name={ic} size={16} /></span>{n}
              </button>
            ))}
          </div>
        </div>
      ))}
    </aside>
  );
}

export function ProductsPanel() {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState("p1");
  const { selectPage } = useEditor();
  return (
    <aside className="lp" style={{ overflowY: "auto" }}>
      <div className="lp-h"><div><h2>Products</h2><div className="xs mut" style={{ marginTop: 2 }}>{products.length} products</div></div><Link href="/products" className="btn sm pr"><Icon name="plus" size={13} />Add</Link></div>
      <TextInput icon="search" value={q} onChange={setQ} placeholder="Search products" style={{ height: 34, marginBottom: 10 }} />
      <div className="col g2">
        {products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())).map((p) => (
          <button key={p.id} onClick={() => { setSel(p.id); selectPage("product"); }} className="row g10" style={{ padding: 8, borderRadius: 10, border: `1px solid ${sel === p.id ? "var(--p3)" : "transparent"}`, background: sel === p.id ? "var(--p05)" : "transparent", textAlign: "left" }}>
            <Jewel kind={p.kind} tone={p.tone} size={28} style={{ width: 40, height: 40, borderRadius: 8 }} />
            <div className="f1"><div className="b sm">{p.name}</div><div className="xs" style={{ color: p.stock === 0 ? "var(--err)" : p.stock < 5 ? "var(--warn)" : "var(--mut)" }}>{p.stock === 0 ? "Out of stock" : p.stock < 5 ? `Only ${p.stock} left` : `${inr(p.salePrice ?? p.price)} · ${p.stock} in stock`}</div></div>
            {sel === p.id && <Icon name="pen" size={14} color="#7C3AED" />}
          </button>
        ))}
      </div>
      <div className="tipcard" style={{ marginTop: 14 }}><Icon name="zap" size={15} color="#7C3AED" /><div className="xs mut" style={{ lineHeight: 1.45 }}>Click a product to see it on your Product page. Changes appear on Shop and Home too.</div></div>
    </aside>
  );
}

export function MediaPanel() {
  const [src, setSrc] = useState<"mine" | "stock" | "ai">("mine");
  const { selected, updateSection } = useEditor();
  const sel = selected();
  return (
    <aside className="lp" style={{ overflowY: "auto" }}>
      <div className="lp-h"><div><h2>Media</h2><div className="xs mut" style={{ marginTop: 2 }}>Click a photo to add it to the selected section</div></div><Btn size="sm" variant="pr" icon="upload" onClick={() => toast("Choose photos to upload")}>Upload</Btn></div>
      <Seg full value={src} onChange={setSrc} options={[{ value: "mine", label: "My photos" }, { value: "stock", label: "Free stock" }, { value: "ai", label: "AI" }]} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginTop: 10 }}>
        {media.slice(0, 9).map((m) => (
          <button key={m.id} aria-label={m.name} data-tip={m.name} onClick={() => {
            if (sel && Array.isArray(sel.content.images)) { updateSection(sel.id, (x) => { (x.content.images as string[]).push(`${m.kind}:${m.tone}`); }); toast("Photo added"); }
            else toast("Select a section with photos first");
          }} style={{ padding: 0, border: "none", background: "none" }}><Jewel kind={m.kind} tone={m.tone} size={40} style={{ height: 72, borderRadius: 8 }} /></button>
        ))}
      </div>
      <div className="col g4" style={{ marginTop: 10, padding: 14, border: "1.5px dashed var(--p3)", borderRadius: 12, background: "var(--p05)", textAlign: "center", alignItems: "center" }}>
        <Icon name="upload" size={18} color="#7C3AED" /><div className="xs b" style={{ color: "var(--p6)" }}>Drop photos to upload</div><div className="xs mut">Auto-resized for fast loading</div>
      </div>
    </aside>
  );
}

export function SettingsPanel() {
  const { doc, edit } = useEditor();
  return (
    <aside className="lp" style={{ width: 320, overflowY: "auto" }}>
      <div className="lp-h"><div><h2>Website settings</h2><div className="xs mut" style={{ marginTop: 2 }}>Apply to your whole website</div></div></div>
      <G>Basics</G>
      <Row t="Site icon (favicon)" d="Shown in browser tabs" right={<Btn size="sm">Change</Btn>} />
      <Row t="Website name" d={business.name} right={<Icon name="chevr" size={14} color="#9A97AE" />} />
      <Row t="Languages" d={doc.settings.languages} right={<span className="pill p"><Icon name="sparkles" size={10} />AI translate</span>} />
      <G>Legal &amp; privacy</G>
      <Row t="Cookie notice" d="Ask visitors before tracking" right={<Toggle on={doc.settings.cookieNotice} onChange={(v) => edit((d) => { d.settings.cookieNotice = v; })} />} />
      <Row t="Privacy Policy & Terms" d="Written by AI from your business details" right={<span className="pill warn">Review</span>} />
      <G>Store</G>
      <Row t="Currency" d="Indian Rupee (₹)" right={<Icon name="chevr" size={14} color="#9A97AE" />} />
      <Row t="Shipping & returns" d="Free insured shipping · 30-day returns" right={<Icon name="chevr" size={14} color="#9A97AE" />} />
      <G>Advanced</G>
      <Row t="Google Analytics & tracking codes" d="For experts" right={<Icon name="chevr" size={14} color="#9A97AE" />} />
      <Row t="Password-protect website" d="Only people with the password can visit" right={<Toggle on={doc.settings.password} onChange={(v) => edit((d) => { d.settings.password = v; })} />} />
    </aside>
  );
}

function Row({ t, d, right }: { t: string; d: string; right: React.ReactNode }) {
  return <div className="row g10" style={{ padding: "10px 0", borderBottom: "1px solid var(--line)" }}><div className="f1"><div className="sm b">{t}</div><div className="xs mut">{d}</div></div>{right}</div>;
}
function G({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: 11, fontWeight: 700, color: "var(--mut2)", letterSpacing: ".07em", textTransform: "uppercase", margin: "12px 0 2px" }}>{children}</div>;
}
