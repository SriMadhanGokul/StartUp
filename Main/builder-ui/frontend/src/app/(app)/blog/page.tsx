"use client";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Jewel } from "@/components/ui/Jewel";
import { Btn, DataTable, DropMenu, PageHead, Pill, Stat, TextInput, toast } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { posts as seed } from "@/lib/mock";

const TONE = { Published: "ok", Scheduled: "blue", Draft: "warn" } as const;

export default function BlogPage() {
  const [list, setList] = useState(seed);
  const [tab, setTab] = useState("All");
  const [q, setQ] = useState("");
  const shown = list.filter((p) => (tab === "All" || p.status === tab) && p.title.toLowerCase().includes(q.toLowerCase()));
  const count = (s: string) => list.filter((p) => s === "All" || p.status === s).length;
  return (
    <>
      <TopBar title="Blog" />
      <div className="content col g16">
        <PageHead title="Blog" sub="Share stories, care tips and news. Every post uses your Blog Post page design automatically."
          actions={<><Btn variant="ai" icon="sparkles" onClick={() => toast("AI is drafting a post. It will appear in Drafts")}>Write a post with AI</Btn><Btn variant="pr" icon="plus">New Post</Btn></>} />
        <div className="row g16 wrap">
          <Stat label="Published posts" value={String(count("Published"))} note={`${count("Draft")} drafts · ${count("Scheduled")} scheduled`} />
          <Stat label="Blog visitors (30 days)" value="3,184" note="↑ 24% vs last month" trend="up" />
          <div className="card kpi f1"><div className="sm mut">Most read</div><div className="b" style={{ margin: "8px 0 3px" }}>How to care for gold jewellery</div><span className="xs mut">1,206 reads</span></div>
          <div className="card kpi f1" style={{ background: "var(--p05)", borderColor: "var(--p2)" }}><div className="row g6 sm" style={{ color: "var(--p6)", fontWeight: 600 }}><Icon name="sparkles" size={13} />Post idea for you</div><div className="b" style={{ margin: "8px 0 3px" }}>Choosing jewellery for a winter wedding</div><button className="xs b" style={{ color: "var(--p6)", background: "none", border: "none", padding: 0, textAlign: "left" }}>Draft it →</button></div>
        </div>
        <DataTable
          toolbar={<div className="row sb" style={{ padding: "4px 16px 0" }}><div className="utabs" style={{ border: "none" }}>{["All", "Published", "Draft", "Scheduled"].map((t) => <span key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t === "Draft" ? "Drafts" : t} <i className="c" style={{ fontStyle: "normal" }}>{count(t)}</i></span>)}</div><TextInput icon="search" value={q} onChange={setQ} placeholder="Search posts" style={{ height: 32, width: 220 }} /></div>}
          head={["Post", "Category", "Status", "Date", "Views", ""]}
          rows={shown.map((p) => [
            <div key="t" className="row g12"><Jewel kind={p.kind} tone={p.tone} size={34} style={{ width: 72, height: 48, borderRadius: 8 }} /><div><div className="b">{p.title}</div><div className="xs mut">By {p.author} · {p.read} min read</div></div></div>,
            <Pill key="c">{p.category}</Pill>,
            <Pill key="s" tone={TONE[p.status as keyof typeof TONE]} dot>{p.status}</Pill>,
            p.date, p.views ? <b key="v">{p.views.toLocaleString()}</b> : <span key="v" className="mut">—</span>,
            <DropMenu key="m" trigger={(o) => <Btn size="sm" variant="ghost" iconOnly icon="moreh" tip="Options" onClick={o} />} items={[
              { label: "Edit", icon: "pen", onClick: () => {} }, { label: "Duplicate", icon: "copy", onClick: () => setList((l) => [...l, { ...p, id: p.id + "c", title: p.title + " (copy)", status: "Draft", views: 0 }]) },
              "divider", { label: "Delete", icon: "trash", danger: true, onClick: () => { setList((l) => l.filter((x) => x.id !== p.id)); toast("Post deleted"); } },
            ]} />,
          ])} />
      </div>
    </>
  );
}
