"use client";
import { useState } from "react";
import { AdminPage } from "@/components/admin";
import { Icon } from "@/components/ui/Icon";
import { Avatar, Btn, Pill, Seg, TextArea, TextInput, toast, type Tone } from "@/components/ui/primitives";

const TICKETS: { id: string; a: string; t: string; u: string; w: string; p: [string, Tone]; c: string; msg: string; ctx: string; reply: string }[] = [
  { id: "T-2291", a: "RM", t: "Payment failed after upgrade", u: "Rahul Mehta", w: "12m", p: ["Urgent", "err"], c: "Billing", msg: "Hi, I tried to upgrade to Business but the payment failed and now I can’t add more products. The money was taken from my UPI though!", ctx: "Payment pay_8Kx1Z failed at the provider (bank timeout). UPI hold of ₹1,499 will auto-reverse in 3–5 days. Plan is still Growth.", reply: "Hi Rahul, sorry about this! The bank timed out, so the upgrade didn’t complete. The ₹1,499 hold will return to your account automatically in 3–5 days. I’ve upgraded you to Business free for 7 days so you can keep working while you retry." },
  { id: "T-2290", a: "CR", t: "Domain not connecting", u: "Carlos Ruiz", w: "40m", p: ["High", "warn"], c: "Domains", msg: "I added the records but my domain still shows an error.", ctx: "ruizrealty.mx has an A record pointing to an old IP (192.0.2.4).", reply: "Hi Carlos, your A record points to an old address. Please change it to 76.223.105.230 and we’ll connect it automatically." },
  { id: "T-2288", a: "MT", t: "How do I add a menu PDF?", u: "Mei Lin Tan", w: "1h", p: ["Normal", "blue"], c: "Editor", msg: "I want customers to download our menu. How?", ctx: "Website uses the Bistro template. File widget is available.", reply: "Hi Mei Lin! Open the editor, go to Widgets and drag “File download” onto your Menu page, then upload your PDF." },
  { id: "T-2285", a: "AR", t: "Translate site to Arabic", u: "Aisha Rahman", w: "3h", p: ["Normal", "blue"], c: "AI", msg: "Can AI translate my whole website to Arabic?", ctx: "Growth plan · 180 AI credits left.", reply: "Yes! Open Settings → Languages, add Arabic and press “Translate with AI”. It will use about 120 credits." },
  { id: "T-2281", a: "TB", t: "Cancel my subscription", u: "Tom Becker", w: "5h", p: ["Low", "gr"], c: "Billing", msg: "Please cancel my plan.", ctx: "Starter plan, payment due.", reply: "Hi Tom, your plan is cancelled. Your website stays online on the free plan." },
];

export default function TicketsAdmin() {
  const [sel, setSel] = useState(TICKETS[0].id);
  const [tab, setTab] = useState("open");
  const [reply, setReply] = useState("");
  const [mode, setMode] = useState<"reply" | "note">("reply");
  const [q, setQ] = useState("");
  const [resolved, setResolved] = useState<string[]>([]);
  const t = TICKETS.find((x) => x.id === sel)!;
  const shown = TICKETS.filter((x) => (tab === "closed" ? resolved.includes(x.id) : !resolved.includes(x.id)) && (x.t + x.u).toLowerCase().includes(q.toLowerCase()));
  return (
    <AdminPage title="Support Tickets" sub={`${TICKETS.length - resolved.length} open · average first reply 38 min`}>
      <div className="row g16" style={{ alignItems: "stretch", minHeight: 640 }}>
        <div className="card col" style={{ width: 360, overflow: "hidden", flex: "none" }}>
          <div className="col g8" style={{ padding: "12px 14px" }}><TextInput icon="search" value={q} onChange={setQ} placeholder="Search tickets" style={{ height: 32 }} /><Seg value={tab} onChange={setTab} options={[{ value: "open", label: `Open ${TICKETS.length - resolved.length}` }, { value: "mine", label: "Mine 4" }, { value: "closed", label: "Closed" }]} /></div>
          {shown.map((x, i) => (
            <button key={x.id} onClick={() => { setSel(x.id); setReply(""); }} className="row g10" style={{ padding: "11px 14px", borderTop: "1px solid var(--line)", alignItems: "flex-start", textAlign: "left", background: sel === x.id ? "var(--p05)" : "#fff", boxShadow: sel === x.id ? "inset 3px 0 0 var(--p)" : undefined, border: "none", borderBlockStart: "1px solid var(--line)" }}>
              <Avatar text={x.a} color={["#7C3AED", "#2563EB", "#16A34A", "#D97706", "#B76E79"][i % 5]} />
              <div className="f1" style={{ minWidth: 0 }}><div className="row sb"><b className="sm">{x.t}</b><span className="xs mut">{x.w}</span></div><div className="xs mut">#{x.id} · {x.u}</div><div className="row g6" style={{ marginTop: 6 }}><Pill tone={x.p[1]}>{x.p[0]}</Pill><Pill>{x.c}</Pill></div></div>
            </button>
          ))}
        </div>
        <div className="card f1 col" style={{ overflow: "hidden" }}>
          <div className="row sb" style={{ padding: "14px 18px", borderBottom: "1px solid var(--line)" }}>
            <div><div className="row g8"><h2 style={{ fontSize: 16 }}>{t.t}</h2><Pill tone={t.p[1]}>{t.p[0]}</Pill></div><div className="xs mut">#{t.id} · {t.u}</div></div>
            <div className="row g8"><span className="pill gr">Assigned to you</span><Btn size="sm" variant="pr" icon="check" onClick={() => { setResolved((r) => [...r, t.id]); toast("Ticket resolved"); }}>Resolve</Btn></div>
          </div>
          <div className="f1 col g14" style={{ padding: 18, gap: 14, background: "#FCFBFE", overflowY: "auto" }}>
            <div className="row g10" style={{ alignItems: "flex-start" }}><Avatar text={t.a} color="#2563EB" /><div className="card" style={{ padding: "11px 13px", maxWidth: 560 }}><div className="sm" style={{ lineHeight: 1.55 }}>{t.msg}</div><div className="xs mut" style={{ marginTop: 6 }}>{t.w} ago</div></div></div>
            <div className="card row g10" style={{ padding: "10px 12px", maxWidth: 620, background: "#F5F9FF", borderColor: "#DBEAFE" }}><Icon name="info" size={15} color="#2563EB" /><div className="xs" style={{ lineHeight: 1.5 }}><b>Account context:</b> {t.ctx}</div></div>
            <div className="card" style={{ padding: "11px 13px", maxWidth: 620, background: "var(--p05)", borderColor: "var(--p2)" }}>
              <div className="row g6 xs b" style={{ color: "var(--p6)" }}><Icon name="sparkles" size={12} />Suggested reply</div>
              <div className="sm" style={{ lineHeight: 1.55, margin: "6px 0 10px" }}>{t.reply}</div>
              <div className="row g6"><Btn size="sm" variant="pr" onClick={() => setReply(t.reply)}>Use reply</Btn>{t.id === "T-2291" && <Btn size="sm" icon="crown" onClick={() => toast("7-day Business upgrade applied")}>Apply 7-day upgrade</Btn>}</div>
            </div>
          </div>
          <div style={{ padding: "12px 18px", borderTop: "1px solid var(--line)" }}>
            <TextArea value={reply} onChange={setReply} placeholder={mode === "reply" ? `Reply to ${t.u.split(" ")[0]}…` : "Internal note (only staff can see this)"} rows={2} />
            <div className="row sb" style={{ marginTop: 8 }}><Seg value={mode} onChange={setMode} options={[{ value: "reply", label: "Reply" }, { value: "note", label: "Internal note" }]} /><Btn variant="pr" icon="mail" disabled={!reply.trim()} onClick={() => { setReply(""); toast(mode === "reply" ? `Reply sent to ${t.u}` : "Note added"); }}>Send</Btn></div>
          </div>
        </div>
      </div>
    </AdminPage>
  );
}
