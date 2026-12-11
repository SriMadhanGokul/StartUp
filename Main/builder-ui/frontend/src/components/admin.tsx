"use client";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Avatar, DataTable, Pager, TableToolbar } from "@/components/ui/primitives";

export function AdminPage({ title, sub, actions, children }: { title: string; sub: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <TopBar admin title={title} sub={sub} />
      <div className="content col g16">
        {actions && <div className="row sb"><div /><div className="row g8">{actions}</div></div>}
        {children}
      </div>
    </>
  );
}

const COLORS = ["#7C3AED", "#2563EB", "#16A34A", "#D97706", "#B76E79", "#0891B2", "#6E6A85", "#DC2626"];
export function Who({ name, sub, i = 0 }: { name: string; sub: string; i?: number }) {
  return <div className="row g10"><Avatar text={name.split(" ").map((w) => w[0]).join("").slice(0, 2)} color={COLORS[i % COLORS.length]} /><div><div className="b">{name}</div><div className="xs mut">{sub}</div></div></div>;
}

/** Searchable admin table. `match` returns the text a row is searched by. */
export function SearchTable<T>({ rows, head, render, match, placeholder, filters, total }: {
  rows: T[]; head: React.ReactNode[]; render: (r: T, i: number) => React.ReactNode[]; match: (r: T) => string; placeholder: string; filters?: string[]; total: string;
}) {
  const [q, setQ] = useState("");
  const shown = rows.filter((r) => match(r).toLowerCase().includes(q.toLowerCase()));
  return (
    <DataTable toolbar={<TableToolbar search={q} onSearch={setQ} placeholder={placeholder} filters={filters} />} head={head} rows={shown.map(render)}
      footer={<Pager text={`Showing 1–${shown.length} of ${total}`} />} />
  );
}
