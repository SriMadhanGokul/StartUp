"use client";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Btn, Field, PageHead, Pill, TextInput, ToggleRow, toast } from "@/components/ui/primitives";
import { collections as seed } from "@/lib/mock";

export default function CollectionsPage() {
  const [list, setList] = useState(seed);
  const [sel, setSel] = useState(seed[0].id);
  const c = list.find((x) => x.id === sel)!;
  const [auto, setAuto] = useState(true);
  const up = (p: Partial<typeof c>) => setList((l) => l.map((x) => (x.id === sel ? { ...x, ...p } : x)));
  return (
    <>
      <TopBar title="Collections" />
      <div className="row f1" style={{ minHeight: 0, alignItems: "stretch" }}>
        <div className="content col g16 f1">
          <PageHead title="Collections" sub="Group products so customers can browse easily. Collections appear on your Shop page." actions={<Btn variant="pr" icon="plus" onClick={() => { const id = `c${Date.now()}`; setList((l) => [...l, { id, name: "New collection", count: 0, mode: "Manual", visible: false, kind: "ring", tone: "c" }]); setSel(id); }}>New Collection</Btn>} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 12 }}>
            {list.map((x) => (
              <button key={x.id} onClick={() => setSel(x.id)} className="card row g12" style={{ padding: 10, textAlign: "left", boxShadow: sel === x.id ? "0 0 0 2px var(--p)" : undefined }}>
                <Jewel kind={x.kind} tone={x.tone} size={44} style={{ width: 76, height: 64, borderRadius: 10 }} />
                <div className="f1"><div className="row g6 b">{x.name}{x.visible ? <Pill small tone="ok">Visible</Pill> : <Pill small>Hidden</Pill>}</div><div className="xs mut" style={{ marginTop: 3 }}>{x.count} products · {x.mode}</div></div>
                <Icon name="drag" size={15} color="#C4C1D2" />
              </button>
            ))}
          </div>
          <div className="card row g12" style={{ padding: "14px 16px", background: "var(--p05)", borderColor: "var(--p2)" }}><Icon name="info" size={17} color="#7C3AED" /><div className="f1 sm"><b>Smart collections</b> update themselves. For example “Under ₹25,000” always shows every product priced below ₹25,000.</div></div>
        </div>
        <aside style={{ width: 420, background: "#fff", borderLeft: "1px solid var(--line)", display: "flex", flexDirection: "column" }}>
          <div className="row sb" style={{ padding: "16px 20px", borderBottom: "1px solid var(--line)" }}><div><div className="xs mut">Edit collection</div><h2 style={{ fontSize: 16 }}>{c.name}</h2></div><Btn size="sm" icon="ext">View on site</Btn></div>
          <div className="col g14 f1" style={{ padding: "16px 20px", gap: 14, overflowY: "auto" }}>
            <Field label="Collection name"><TextInput value={c.name} onChange={(v) => up({ name: v })} /></Field>
            <Field label="Cover image"><Jewel kind={c.kind} tone={c.tone} size={70} style={{ height: 96, borderRadius: 12 }} /></Field>
            <Field label="How should products be added?">
              <div className="row g8">
                {[[false, "Manually", "I pick each product"], [true, "Automatically", "Based on rules"]].map(([v, t, d]) => (
                  <button key={t as string} onClick={() => setAuto(v as boolean)} className={`opt f1${auto === v ? " on" : ""}`} style={{ padding: "10px 12px", textAlign: "left" }}><div className="b sm">{t}</div><div className="xs mut">{d}</div></button>
                ))}
              </div>
            </Field>
            {auto && (
              <Field label="Include products where">
                <div className="col g8">
                  <div className="row g8"><TextInput value="Category" style={{ height: 32 }} className="f1" /><TextInput value="is" style={{ height: 32, width: 70 }} /><TextInput value="Rings" style={{ height: 32 }} className="f1" /></div>
                  <div className="row g8"><TextInput value="Tag" style={{ height: 32 }} className="f1" /><TextInput value="has" style={{ height: 32, width: 70 }} /><TextInput value="engagement" style={{ height: 32 }} className="f1" /></div>
                  <span className="xs b" style={{ color: "var(--p6)" }}>+ Add condition</span>
                </div>
              </Field>
            )}
            <ToggleRow title="Show in Shop menu" desc="Adds it to your Shop page filters" on={c.visible} onChange={(v) => up({ visible: v })} />
          </div>
          <div className="row sb" style={{ padding: "12px 20px", borderTop: "1px solid var(--line)" }}>
            <Btn variant="ghost" icon="trash" style={{ color: "var(--err)" }} onClick={() => { setList((l) => l.filter((x) => x.id !== sel)); setSel(list[0].id); toast("Collection deleted"); }}>Delete</Btn>
            <Btn variant="pr" icon="check" onClick={() => toast("Collection saved")}>Save Collection</Btn>
          </div>
        </aside>
      </div>
    </>
  );
}
