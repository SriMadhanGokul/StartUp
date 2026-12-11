"use client";
import { useState } from "react";
import { AdminPage } from "@/components/admin";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Btn, Field, Pill, TextInput, Toggle, toast } from "@/components/ui/primitives";

const NAV: [IconName, string][] = [["settings", "General"], ["palette", "Branding"], ["cpu", "AI providers"], ["mail", "Email & notifications"], ["card", "Payments"], ["globe", "Domains & hosting"], ["shield", "Security"], ["languages", "Languages"], ["server", "Maintenance"]];

export default function PlatformSettings() {
  const [nav, setNav] = useState("General");
  const [g, setG] = useState({ name: "Lumora", sub: "lumora.site", email: "help@lumora.app", credits: "50" });
  const [sec, setSec] = useState({ twoStep: true, moderate: true, google: true, maintenance: false });
  return (
    <AdminPage title="Platform Settings" sub="Global settings for the whole Lumora platform" actions={<><Btn>Discard</Btn><Btn variant="pr" icon="check" onClick={() => toast("Platform settings saved")}>Save changes</Btn></>}>
      <div className="row g20" style={{ alignItems: "flex-start" }}>
        <div className="col g4" style={{ width: 210, flex: "none" }}>
          {NAV.map(([ic, l]) => <button key={l} onClick={() => setNav(l)} className="row g8" style={{ height: 34, padding: "0 10px", borderRadius: 9, fontSize: 12.5, fontWeight: nav === l ? 600 : 500, background: nav === l ? "#fff" : "transparent", border: nav === l ? "1px solid var(--line)" : "1px solid transparent", boxShadow: nav === l ? "var(--sh)" : undefined, textAlign: "left" }}><Icon name={ic} size={15} />{l}</button>)}
        </div>
        <div className="col g16 f1">
          <div className="card sect col g12"><h2>General</h2>
            <div className="frow"><Field label="Platform name"><TextInput value={g.name} onChange={(v) => setG({ ...g, name: v })} /></Field><Field label="Free website address"><TextInput prefix="yourname." value={g.sub} onChange={(v) => setG({ ...g, sub: v })} /></Field></div>
            <div className="frow"><Field label="Support email"><TextInput value={g.email} onChange={(v) => setG({ ...g, email: v })} /></Field><Field label="Default language"><label className="inp"><select defaultValue="English"><option>English</option><option>Hindi</option><option>Arabic</option></select></label></Field></div>
          </div>
          <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
            <div className="card sect col g10 f1" style={{ minWidth: 320 }}><h2>AI providers</h2>
              {([["Text generation", "claude-sonnet-5-5 · fallback claude-haiku-5-5", "sparkles", ""], ["Translation", "40 languages", "languages", "b"], ["Image suggestions", "Stock photo search", "image", "o"]] as const).map(([a, b, i, k]) => (
                <div key={a} className="row g10" style={{ padding: "10px 12px", border: "1px solid var(--line)", borderRadius: 12 }}><span className={`ic2 sm ${k}`}><Icon name={i} size={14} /></span><div className="f1"><div className="sm b">{a}</div><div className="xs mut">{b}</div></div><Pill tone="ok">Connected</Pill></div>
              ))}
              <div className="row g10"><span className="sm f1">Max AI credits for free plan</span><TextInput value={g.credits} onChange={(v) => setG({ ...g, credits: v })} style={{ height: 30, width: 90 }} /></div>
            </div>
            <div className="card sect col g8 f1" style={{ minWidth: 320 }}><h2>Security &amp; access</h2>
              {([["twoStep", "Require 2-step sign-in for admins", "All super-admin accounts"], ["moderate", "Auto-moderate new websites", "Scan for spam and copyright issues"], ["google", "Allow sign-up with Google", "One-click sign up"], ["maintenance", "Maintenance mode", "Shows a notice; live websites stay online"]] as const).map(([k, a, d]) => (
                <div key={k} className="lrow"><div className="f1"><div className="sm b">{a}</div><div className="xs mut">{d}</div></div><Toggle on={sec[k]} onChange={(v) => setSec((s) => ({ ...s, [k]: v }))} label={a} /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminPage>
  );
}
