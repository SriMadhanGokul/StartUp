"use client";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Avatar, Btn, Field, Pill, TextInput, Toggle, toast } from "@/components/ui/primitives";
import { business } from "@/lib/mock";

const NAV: [IconName, string][] = [["user", "Profile"], ["lock", "Password & security"], ["users", "Team members"], ["bell", "Notifications"], ["languages", "Language & region"], ["download", "Export my data"]];

export default function SettingsPage() {
  const [nav, setNav] = useState("Profile");
  const [name, setName] = useState(business.owner.name);
  const [phone, setPhone] = useState(business.phone);
  const [notif, setNotif] = useState({ orders: true, enquiries: true, weekly: true, tips: false });
  const [team, setTeam] = useState([{ i: "MS", n: "Meera Soni", d: "Can edit website & products", r: "Editor", c: "#B76E79" }, { i: "AS", n: "Arjun Soni", d: "Can see orders & enquiries", r: "Viewer", c: "#2563EB" }]);
  const [invite, setInvite] = useState("");
  return (
    <>
      <TopBar title="Account Settings" />
      <div className="content row g20" style={{ alignItems: "flex-start" }}>
        <div className="col g4" style={{ width: 200, flex: "none" }}>
          {NAV.map(([ic, l]) => <button key={l} onClick={() => setNav(l)} className="row g8" style={{ height: 34, padding: "0 10px", borderRadius: 9, fontSize: 12.5, fontWeight: nav === l ? 600 : 500, background: nav === l ? "#fff" : "transparent", border: nav === l ? "1px solid var(--line)" : "1px solid transparent", boxShadow: nav === l ? "var(--sh)" : undefined, textAlign: "left" }}><Icon name={ic} size={15} />{l}</button>)}
          <button className="row g8" style={{ height: 34, padding: "0 10px", fontSize: 12.5, color: "var(--err)", background: "none", border: "none" }} onClick={() => toast("We’ll email you to confirm account deletion")}><Icon name="trash" size={15} />Delete account</button>
        </div>
        <div className="col g16 f1">
          <div className="card sect">
            <div className="row sb"><div><h2>Profile</h2><div className="xs mut">How you appear to your team</div></div><Btn size="sm" variant="pr" icon="check" onClick={() => toast("Profile saved")}>Save changes</Btn></div>
            <div className="row g20" style={{ marginTop: 16, alignItems: "flex-start" }}>
              <div className="col g8" style={{ alignItems: "center" }}><div className="avatar" style={{ width: 76, height: 76, fontSize: 24 }}>{name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div><span className="xs b" style={{ color: "var(--p6)" }}>Change photo</span></div>
              <div className="f1 col g12">
                <div className="frow"><Field label="Full name"><TextInput value={name} onChange={setName} /></Field><Field label="Email"><label className="inp"><span className="f1">{business.owner.email}</span><Pill small tone="ok">Verified</Pill></label></Field></div>
                <div className="frow"><Field label="Phone"><TextInput value={phone} onChange={setPhone} /></Field><Field label="Time zone"><label className="inp"><select defaultValue="India (GMT+5:30)"><option>India (GMT+5:30)</option><option>UAE (GMT+4:00)</option><option>UK (GMT+0:00)</option></select></label></Field></div>
              </div>
            </div>
          </div>
          <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
            <div className="card sect f1" style={{ minWidth: 340 }}>
              <div className="row sb"><h2>Team members</h2></div>
              <div className="lrow"><Avatar text="PS" /><div className="f1"><div className="b sm">{name} (you)</div><div className="xs mut">{business.owner.email}</div></div><Pill tone="p">Owner</Pill></div>
              {team.map((t) => <div key={t.n} className="lrow"><Avatar text={t.i} color={t.c} /><div className="f1"><div className="b sm">{t.n}</div><div className="xs mut">{t.d}</div></div><Pill>{t.r}</Pill></div>)}
              <form className="row g8" style={{ marginTop: 10 }} onSubmit={(e) => { e.preventDefault(); if (!/\S+@\S+\.\S+/.test(invite)) { toast("Please enter a valid email"); return; } setTeam((t) => [...t, { i: invite[0].toUpperCase(), n: invite, d: "Invitation sent just now", r: "Editor", c: "#9A97AE" }]); setInvite(""); toast("Invitation sent"); }}>
                <TextInput value={invite} onChange={setInvite} placeholder="name@email.com" icon="mail" className="f1" /><button type="submit" className="btn"><Icon name="plus" size={14} />Invite</button>
              </form>
            </div>
            <div className="card sect f1" style={{ minWidth: 300 }}>
              <h2>Notifications</h2><div className="xs mut" style={{ marginBottom: 4 }}>Choose what we email you about</div>
              {([["orders", "New orders", "Right away"], ["enquiries", "New enquiries", "Right away"], ["weekly", "Weekly performance report", "Every Monday"], ["tips", "Product tips & news", "Once a month"]] as const).map(([k, t, d]) => (
                <div key={k} className="lrow"><div className="f1"><div className="b sm">{t}</div><div className="xs mut">{d}</div></div><Toggle on={notif[k]} onChange={(v) => setNotif((n) => ({ ...n, [k]: v }))} label={t} /></div>
              ))}
            </div>
          </div>
          <div className="card sect row g14"><span className="ic2 g"><Icon name="shield" size={17} /></span><div className="f1"><div className="b">Two-step sign-in is on</div><div className="xs mut">We send a code to your phone when you sign in from a new device.</div></div><Btn size="sm">Manage</Btn></div>
        </div>
      </div>
    </>
  );
}
