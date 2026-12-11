"use client";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Icon } from "@/components/ui/Icon";
import { Avatar, Btn, Pill, Seg, TextArea, TextInput, toast } from "@/components/ui/primitives";
import { enquiries as seed } from "@/lib/mock";

const REPLIES = [
  "Hi Ananya, congratulations! Yes, we design custom bridal sets. We’d love to show you our kundan collection and sketch a set within your budget. Would you like to book a free consultation at our Jaipur store or on video call?",
  "Hello Ananya, thank you for reaching out! Custom bridal sets are our speciality. Could you share your outfit colours? We’ll send a few kundan designs within your ₹3–4 lakh budget.",
];

export default function EnquiriesPage() {
  const [list, setList] = useState(seed);
  const [filter, setFilter] = useState<"All" | "New" | "Replied" | "Archived">("All");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(seed[0].id);
  const [reply, setReply] = useState("");
  const [sug, setSug] = useState(0);
  const [showSug, setShowSug] = useState(true);
  const e = list.find((x) => x.id === sel);
  const shown = list.filter((x) => (filter === "All" || x.status === filter) && (x.name + x.message).toLowerCase().includes(q.toLowerCase()));
  const send = () => { if (!reply.trim()) return; setList((l) => l.map((x) => (x.id === sel ? { ...x, status: "Replied" } : x))); setReply(""); toast(`Reply sent to ${e?.email}`); };

  return (
    <>
      <TopBar title="Contact Enquiries" />
      <div className="row f1" style={{ minHeight: 0, alignItems: "stretch" }}>
        <div className="col" style={{ width: 380, background: "#fff", borderRight: "1px solid var(--line)", flex: "none" }}>
          <div className="col g10" style={{ padding: "14px 16px 10px" }}>
            <div className="row sb"><h2 style={{ fontSize: 16 }}>Enquiries</h2><Pill tone="warn">{list.filter((x) => x.status === "New").length} new</Pill></div>
            <TextInput icon="search" value={q} onChange={setQ} placeholder="Search by name or message" style={{ height: 32 }} />
            <Seg value={filter} onChange={setFilter} options={["All", "New", "Replied", "Archived"].map((v) => ({ value: v as typeof filter, label: v }))} />
          </div>
          <div style={{ overflowY: "auto" }}>
            {shown.map((x) => (
              <button key={x.id} onClick={() => { setSel(x.id); setShowSug(true); }} className="row g10" style={{ width: "100%", padding: "12px 16px", borderBottom: "1px solid var(--line)", textAlign: "left", alignItems: "flex-start", background: sel === x.id ? "var(--p05)" : "#fff", boxShadow: sel === x.id ? "inset 3px 0 0 var(--p)" : undefined, border: "none", borderBlockEnd: "1px solid var(--line)" }}>
                <Avatar text={x.initials} color={x.color} />
                <div className="f1" style={{ minWidth: 0 }}>
                  <div className="row sb"><b className="sm">{x.name}</b><span className="xs mut">{x.when}</span></div>
                  <div style={{ fontSize: 12, color: "var(--mut)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginTop: 2 }}>{x.message}</div>
                  <div className="row g6" style={{ marginTop: 6 }}>{x.status === "New" ? <Pill small tone="warn">New</Pill> : <Pill small tone="ok">Replied</Pill>}<Pill small>{x.source}</Pill></div>
                </div>
              </button>
            ))}
            {!shown.length && <div className="mut sm" style={{ padding: 24, textAlign: "center" }}>No enquiries here yet.</div>}
          </div>
        </div>
        {e ? (
          <div className="f1 col" style={{ minWidth: 0 }}>
            <div className="row sb" style={{ padding: "14px 22px", background: "#fff", borderBottom: "1px solid var(--line)" }}>
              <div className="row g10"><Avatar text={e.initials} color={e.color} size={38} /><div><div className="b md">{e.name}</div><div className="xs mut">{e.email} · {e.phone}</div></div></div>
              <div className="row g8"><a href={`tel:${e.phone}`} className="btn sm"><Icon name="phone" size={13} />Call</a><Btn size="sm" icon="msg">WhatsApp</Btn><Btn size="sm" icon="check" onClick={() => { setList((l) => l.map((x) => (x.id === sel ? { ...x, status: "Replied" } : x))); toast("Marked as done"); }}>Mark done</Btn><Btn size="sm" iconOnly icon="trash" tip="Archive" onClick={() => { setList((l) => l.map((x) => (x.id === sel ? { ...x, status: "Archived" } : x))); toast("Enquiry archived"); }} /></div>
            </div>
            <div className="f1 col g16" style={{ padding: 22, overflowY: "auto" }}>
              <div className="row" style={{ justifyContent: "center" }}><Pill>Sent from {e.source} · Today 10:24 AM</Pill></div>
              <div style={{ maxWidth: 560, padding: "12px 14px", borderRadius: 14, background: "#fff", border: "1px solid var(--line)", fontSize: 13, lineHeight: 1.55 }}>{e.message}</div>
              {showSug && (
                <div className="card" style={{ padding: "12px 14px", maxWidth: 560, background: "var(--p05)", borderColor: "var(--p2)" }}>
                  <div className="row g6 xs b" style={{ color: "var(--p6)" }}><Icon name="sparkles" size={13} />AI suggested reply</div>
                  <div className="sm" style={{ lineHeight: 1.55, margin: "7px 0 10px", color: "var(--ink2)" }}>{REPLIES[sug % 2].replace("Ananya", e.name.split(" ")[0])}</div>
                  <div className="row g6"><Btn size="sm" variant="pr" onClick={() => { setReply(REPLIES[sug % 2].replace("Ananya", e.name.split(" ")[0])); setShowSug(false); }}>Use this reply</Btn><Btn size="sm" icon="refresh" onClick={() => setSug((n) => n + 1)}>Regenerate</Btn><Btn size="sm" variant="ghost" onClick={() => setShowSug(false)}>Dismiss</Btn></div>
                </div>
              )}
            </div>
            <div style={{ padding: "14px 22px", background: "#fff", borderTop: "1px solid var(--line)" }}>
              <TextArea value={reply} onChange={setReply} placeholder="Write a reply…" rows={3} />
              <div className="row sb" style={{ marginTop: 10 }}><span className="xs mut">Reply goes to {e.email}</span><Btn variant="pr" icon="mail" disabled={!reply.trim()} onClick={send}>Send Reply</Btn></div>
            </div>
          </div>
        ) : <div className="f1" />}
      </div>
    </>
  );
}
