"use client";
import { useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Btn, Field, Modal, TextInput, ToggleRow, toast } from "@/components/ui/primitives";
import { business } from "@/lib/mock";
import { useEditor } from "../store";
import type { BlockType } from "../types";

const TYPES: { id: string; name: string; desc: string; icon: IconName; sections: BlockType[] }[] = [
  { id: "contact", name: "Contact", desc: "Form, map & hours", icon: "mail", sections: ["pageHeading", "contact"] },
  { id: "about", name: "About / Story", desc: "Photo, story, team", icon: "book", sections: ["about", "stats", "testimonials"] },
  { id: "gallery", name: "Gallery", desc: "Photo grid", icon: "grid", sections: ["pageHeading", "gallery"] },
  { id: "faq", name: "FAQ", desc: "Questions & answers", icon: "help", sections: ["pageHeading", "faq"] },
  { id: "collection", name: "Collection", desc: "Products from a collection", icon: "bag", sections: ["pageHeading", "shopGrid"] },
  { id: "text", name: "Text / Policy", desc: "Shipping, returns, legal", icon: "file", sections: ["pageHeading", "legal"] },
  { id: "blank", name: "Blank page", desc: "Start empty", icon: "plus", sections: [] },
  { id: "ai", name: "Create with AI", desc: "Describe the page you need", icon: "sparkles", sections: ["pageHeading", "about", "faq"] },
];
const slug = (s: string) => s.toLowerCase().trim().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Modal for creating a new page from a ready-made layout. */
export function AddPageModal() {
  const { addPageOpen, set, addPage, doc } = useEditor();
  const [type, setType] = useState("contact");
  const [name, setName] = useState("");
  const [path, setPath] = useState("");
  const [pathEdited, setPathEdited] = useState(false);
  const [inMenu, setInMenu] = useState(true);
  const [inFooter, setInFooter] = useState(false);
  const [ai, setAi] = useState(true);
  const [busy, setBusy] = useState(false);

  const finalPath = pathEdited ? path : slug(name);
  const taken = doc.pages.some((p) => p.path === finalPath);
  const lastMenu = doc.menus.main[doc.menus.main.length - 1]?.label;
  const close = () => { set({ addPageOpen: false }); setName(""); setPathEdited(false); setBusy(false); };
  const create = () => {
    if (!name.trim() || taken) return;
    setBusy(true);
    const t = TYPES.find((x) => x.id === type)!;
    // TODO(api): POST /websites/:id/pages (and AI fill when `ai` is on)
    setTimeout(() => { addPage({ name: name.trim(), path: finalPath, inMenu, inFooter, icon: t.icon === "plus" ? "file" : t.icon }, t.sections); toast(`“${name.trim()}” page created`); close(); }, ai ? 900 : 300);
  };

  return (
    <Modal open={addPageOpen} onClose={close} width={940}>
      <div className="row sb" style={{ padding: "18px 22px", borderBottom: "1px solid var(--line)" }}>
        <div><h2 style={{ fontSize: 18 }}>Add a new page</h2><div className="sm mut" style={{ marginTop: 2 }}>Pick a ready-made layout. It comes styled to match your website.</div></div>
        <Btn variant="ghost" iconOnly icon="x" tip="Close" onClick={close} />
      </div>
      <div className="col g16" style={{ padding: "16px 22px", overflowY: "auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
          {TYPES.map((t) => (
            <button key={t.id} onClick={() => setType(t.id)} style={{ textAlign: "left", border: `1.5px solid ${type === t.id ? "var(--p)" : "var(--line)"}`, boxShadow: type === t.id ? "0 0 0 4px rgba(124,58,237,.1)" : undefined, borderRadius: 14, overflow: "hidden", background: "#fff", position: "relative", padding: 0 }}>
              <div style={{ height: 76, background: t.id === "ai" ? "linear-gradient(135deg,#F5F0FF,#fff)" : t.id === "blank" ? "#fff" : "#FBF6EF", display: "grid", placeItems: "center", borderBottom: "1px solid var(--line)" }}>
                <span className="ic2" style={t.id === "ai" ? { background: "var(--p)", color: "#fff" } : undefined}><Icon name={t.icon} size={17} /></span>
              </div>
              {type === t.id && <span style={{ position: "absolute", top: 8, right: 8, width: 20, height: 20, borderRadius: "50%", background: "var(--p)", color: "#fff", display: "grid", placeItems: "center" }}><Icon name="check" size={11} /></span>}
              <div style={{ padding: "8px 10px" }}><div className="b sm">{t.name}</div><div className="xs mut">{t.desc}</div></div>
            </button>
          ))}
        </div>
        <div className="row g14" style={{ alignItems: "flex-start", gap: 14 }}>
          <div className="f1"><Field label="Page name"><TextInput value={name} onChange={setName} placeholder="e.g. Book a Consultation" /></Field></div>
          <div className="f1">
            <Field label="Page address" hint={taken ? <span style={{ color: "var(--err)" }}>Another page already uses this address. Try a different name.</span> : "Created automatically from the name."}>
              <TextInput prefix={`${business.domain}/`} value={finalPath} onChange={(v) => { setPathEdited(true); setPath(slug(v)); }} />
            </Field>
          </div>
        </div>
        <div className="row g10">
          <div className="f1"><ToggleRow title="Show in main menu" desc={lastMenu ? `Added after “${lastMenu}”` : undefined} on={inMenu} onChange={setInMenu} /></div>
          <div className="f1"><ToggleRow title="Show in footer" on={inFooter} onChange={setInFooter} /></div>
          <div className="f1"><ToggleRow title="Fill with AI text" desc="Uses your business details" on={ai} onChange={setAi} /></div>
        </div>
      </div>
      <div className="row sb" style={{ padding: "14px 22px", borderTop: "1px solid var(--line)", background: "#FBFAFD" }}>
        <span className="xs mut">The page is saved as a draft until you publish</span>
        <div className="row g8"><Btn onClick={close}>Cancel</Btn><Btn variant="pr" icon={busy ? "refresh" : "plus"} disabled={!name.trim() || taken || busy} onClick={create}>{busy ? "Creating…" : "Create page"}</Btn></div>
      </div>
    </Modal>
  );
}
