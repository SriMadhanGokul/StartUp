"use client";
import { useState } from "react";
import { Wizard } from "@/components/Wizard";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Pill, TextInput } from "@/components/ui/primitives";

const OPTIONS = [
  { id: "ai", title: "Build it with AI", desc: "Answer a few simple questions. AI picks a design and writes your pages, ready for you to review.", icon: "sparkles" as const },
  { id: "template", title: "Pick a template", desc: "Browse 128 professional designs made for your type of business, then fill in your details.", icon: "grid" as const },
  { id: "copy", title: "Copy one of my websites", desc: "Start from a website you already have. Great for a second shop or a new brand.", icon: "copy" as const },
];

export default function CreateWebsitePage() {
  const [name, setName] = useState("Ivy & Gold Bridal");
  const [pick, setPick] = useState("ai");
  return (
    <Wizard step={0} next={pick === "template" ? "/onboarding/templates" : "/onboarding/business"} footNote={<a href="/dashboard" className="btn">Cancel</a>}>
      <div className="col g20" style={{ width: 1040, maxWidth: "100%", alignItems: "center", paddingTop: 14 }}>
        <Pill tone="p" icon="sparkles">Takes about 5 minutes</Pill>
        <div style={{ textAlign: "center" }}><h1 style={{ fontSize: 32 }}>Let’s create your new website</h1><div className="mut md" style={{ marginTop: 8 }}>Choose how you’d like to start. You can change everything later.</div></div>
        <TextInput icon="store" value={name} onChange={setName} placeholder="Website name" style={{ width: 520, height: 48, fontSize: 14, borderRadius: 12, boxShadow: "var(--sh)" }} />
        <div className="row g16 wrap" style={{ width: "100%", alignItems: "stretch" }}>
          {OPTIONS.map((o) => (
            <button key={o.id} onClick={() => setPick(o.id)} className={`opt f1${pick === o.id ? " on" : ""}`} style={{ padding: 20, textAlign: "left", minWidth: 280 }}>
              {pick === o.id && <span className="tick"><Icon name="check" size={12} /></span>}
              {o.id === "ai" ? <span style={{ alignSelf: "flex-start" }}><Pill tone="ok">Recommended</Pill></span> : <span style={{ height: 22 }} />}
              <span className="ic2" style={{ width: 46, height: 46, borderRadius: 13, ...(o.id === "ai" ? { background: "var(--p)", color: "#fff" } : {}) }}><Icon name={o.icon} size={22} /></span>
              <div className="b lg">{o.title}</div>
              <div className="mut sm" style={{ lineHeight: 1.55 }}>{o.desc}</div>
              {o.id === "ai" && <div className="col g6 sm" style={{ marginTop: 4 }}>{["All 10 pages pre-filled", "Images suggested for you", "Nothing is published without you"].map((t) => <span key={t} className="row g6"><Icon name="check" size={13} color="#16A34A" />{t}</span>)}</div>}
              {o.id === "template" && <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: "auto" }}>{(["a", "e", "d", "c"] as const).map((t) => <Jewel key={t} tone={t} style={{ height: 62, borderRadius: 8 }} />)}</div>}
              {o.id === "copy" && <div className="col g8" style={{ marginTop: "auto" }}>{[["Ivy & Gold Jewellery", "10 pages · Live", "a"], ["Ivy & Gold Pop-up", "4 pages · Draft", "f"]].map(([n, d, t]) => <div key={n} className="row g10" style={{ padding: "9px 10px", border: "1px solid var(--line)", borderRadius: 10 }}><Jewel tone={t as "a"} style={{ width: 34, height: 26, borderRadius: 5 }} /><div><div className="sm b">{n}</div><div className="xs mut">{d}</div></div></div>)}</div>}
            </button>
          ))}
        </div>
      </div>
    </Wizard>
  );
}
