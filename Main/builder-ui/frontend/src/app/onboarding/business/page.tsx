"use client";
import { useState } from "react";
import { Wizard } from "@/components/Wizard";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Field, TextArea, TextInput } from "@/components/ui/primitives";

export default function BusinessInfoPage() {
  const [f, setF] = useState({ name: "Ivy & Gold Bridal", what: "Handcrafted bridal jewellery sets, gold necklaces, kundan and polki pieces, and custom wedding jewellery.", phone: "+91 98290 41122", email: "hello@ivyandgold.com", address: "14 Johari Bazaar, Jaipur, Rajasthan 302003", insta: "ivyandgold", fb: "", wa: "" });
  const set = (k: keyof typeof f) => (v: string) => setF((x) => ({ ...x, [k]: v }));
  return (
    <Wizard step={1} back="/onboarding" next={f.name.trim() ? "/onboarding/category" : undefined} nextLabel="Next: Category">
      <div className="row g24 wrap" style={{ width: 1180, maxWidth: "100%", alignItems: "flex-start", paddingBottom: 20 }}>
        <div className="card f1" style={{ padding: "24px 28px", minWidth: 520 }}>
          <h1>Tell us about your business</h1><div className="mut" style={{ margin: "4px 0 20px" }}>We’ll use this to fill your website automatically. Only the name is required.</div>
          <div className="row g20" style={{ alignItems: "flex-start" }}>
            <div style={{ width: 132 }}>
              <div className="lbl">Logo</div>
              <label className="col" style={{ width: 132, height: 132, borderRadius: 16, border: "1.5px dashed var(--p3)", background: "var(--p05)", alignItems: "center", justifyContent: "center", gap: 6, color: "var(--p6)", cursor: "pointer" }}>
                <div style={{ width: 58, height: 58, borderRadius: 14, background: "linear-gradient(135deg,#F7E7CE,#D9B77A)", display: "grid", placeItems: "center", fontFamily: "var(--font-playfair)", fontSize: 24, fontWeight: 600, color: "#5A3E12" }}>I&amp;G</div>
                <span className="xs b">Change logo</span><input type="file" accept="image/*" style={{ display: "none" }} />
              </label>
              <div className="hint">No logo? <span style={{ color: "var(--p6)", fontWeight: 600 }}>Make one with AI</span></div>
            </div>
            <div className="f1 col g14" style={{ gap: 14 }}>
              <Field label={<>Business name <span style={{ color: "var(--err)" }}>*</span></>} hint={!f.name.trim() ? <span style={{ color: "var(--err)" }}>Please add your business name.</span> : undefined}><TextInput value={f.name} onChange={set("name")} /></Field>
              <Field label="What do you sell or offer?" hint="Write it the way you’d explain it to a friend. AI will polish it."><TextArea value={f.what} onChange={set("what")} /></Field>
            </div>
          </div>
          <div className="frow" style={{ marginTop: 14 }}><Field label="Phone"><TextInput value={f.phone} onChange={set("phone")} /></Field><Field label="Email"><TextInput value={f.email} onChange={set("email")} /></Field></div>
          <div className="frow" style={{ marginTop: 14 }}><div style={{ flex: 2 }}><Field label={<>Shop address <span className="xs mut" style={{ fontWeight: 500 }}>· optional</span></>}><TextInput value={f.address} onChange={set("address")} /></Field></div><Field label="Languages"><label className="inp"><select defaultValue="English, Hindi"><option>English</option><option>English, Hindi</option><option>English, Tamil</option></select></label></Field></div>
          <div style={{ marginTop: 14 }}><div className="lbl">Social media <span className="xs mut" style={{ fontWeight: 500 }}>· optional</span></div><div className="row g8"><TextInput prefix="instagram.com/" value={f.insta} onChange={set("insta")} className="f1" /><TextInput placeholder="facebook.com/…" value={f.fb} onChange={set("fb")} className="f1" /><TextInput placeholder="WhatsApp number" value={f.wa} onChange={set("wa")} className="f1" /></div></div>
        </div>
        <div className="col g14" style={{ width: 360 }}>
          <div className="card" style={{ padding: 16 }}>
            <div className="xs b mut" style={{ letterSpacing: ".06em", marginBottom: 10 }}>LIVE PREVIEW</div>
            <div style={{ border: "1px solid var(--line)", borderRadius: 10, overflow: "hidden", background: "#FFFCF8" }}>
              <div className="row sb" style={{ padding: "9px 12px", borderBottom: "1px solid #F0E9DF" }}><span className="serif b" style={{ fontSize: 13 }}>{f.name || "Your business"}</span><span className="xs mut2">— — —</span></div>
              <Jewel kind="neck" tone="d" size={90} style={{ height: 120 }} />
              <div style={{ padding: 12 }}><div className="serif" style={{ fontSize: 15, color: "#231C17" }}>{f.what.split(",")[0] || "What you sell"}</div><div className="row g6 xs" style={{ marginTop: 10, color: "#7A6C5E" }}><Icon name="phone" size={11} />{f.phone}</div></div>
            </div>
          </div>
          <div className="card row g10" style={{ padding: 14, alignItems: "flex-start", background: "var(--p05)", borderColor: "var(--p2)" }}><Icon name="sparkles" size={17} color="#7C3AED" /><div><div className="b sm">Why we ask</div><div className="xs mut" style={{ lineHeight: 1.5, marginTop: 3 }}>Your details appear in the header, footer, Contact page and Google listing, so customers can reach you.</div></div></div>
        </div>
      </div>
    </Wizard>
  );
}
