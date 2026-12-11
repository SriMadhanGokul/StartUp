"use client";
import { useState } from "react";
import { AdminPage, SearchTable, Who } from "@/components/admin";
import { Btn, DropMenu, Pill, Stat, toast, type Tone } from "@/components/ui/primitives";

type U = { n: string; e: string; plan: string; ws: number; c: string; su: string; la: string; st: [string, Tone] };
const SEED: U[] = [
  { n: "Priya Soni", e: "priya@ivyandgold.com", plan: "Business", ws: 3, c: "India", su: "12 Mar 2026", la: "2 min ago", st: ["Active", "ok"] },
  { n: "Daniel Okafor", e: "dan@okaforstudio.co", plan: "Premium", ws: 7, c: "Nigeria", su: "3 Jan 2026", la: "1 h ago", st: ["Active", "ok"] },
  { n: "Mei Lin Tan", e: "meilin@harbourbakes.sg", plan: "Growth", ws: 1, c: "Singapore", su: "28 Aug 2026", la: "Yesterday", st: ["Active", "ok"] },
  { n: "Carlos Ruiz", e: "carlos@ruizrealty.mx", plan: "Business", ws: 2, c: "Mexico", su: "9 May 2026", la: "3 days ago", st: ["Trial", "blue"] },
  { n: "Aisha Rahman", e: "aisha@noorfashion.ae", plan: "Growth", ws: 2, c: "UAE", su: "17 Feb 2026", la: "5 h ago", st: ["Active", "ok"] },
  { n: "Tom Becker", e: "tom@beckerfit.de", plan: "Starter", ws: 1, c: "Germany", su: "30 Oct 2026", la: "12 days ago", st: ["Payment due", "warn"] },
  { n: "Unknown Seller", e: "deals4u@mailbox.xyz", plan: "Starter", ws: 4, c: "—", su: "8 Nov 2026", la: "1 day ago", st: ["Suspended", "err"] },
];

export default function UsersAdmin() {
  const [users, setUsers] = useState(SEED);
  const setStatus = (e: string, st: U["st"]) => setUsers((u) => u.map((x) => (x.e === e ? { ...x, st } : x)));
  return (
    <AdminPage title="User Management" sub="48,214 users across all plans" actions={<><Btn icon="shield">Invite admin</Btn><Btn variant="pr" icon="plus">Add user</Btn></>}>
      <div className="row g16 wrap"><Stat label="Total users" value="48,214" note="↑ 6.8% this month" trend="up" /><Stat label="Active today" value="9,402" note="19.5% of users" /><Stat label="New this week" value="812" note="↑ 4.2%" trend="up" /><Stat label="On free trial" value="1,936" note="38% convert" /><Stat label="Suspended" value={String(users.filter((u) => u.st[0] === "Suspended").length + 26)} note="4 flagged today" trend="down" /></div>
      <SearchTable rows={users} total="48,214" placeholder="Search name, email or ID" filters={["Plan", "Status", "Country", "Signed up"]} match={(u) => u.n + u.e}
        head={["User", "Plan", "Websites", "Country", "Signed up", "Last active", "Status", ""]}
        render={(u, i) => [<Who key="w" name={u.n} sub={u.e} i={i} />, <Pill key="p" tone={["Business", "Premium"].includes(u.plan) ? "p" : "gr"}>{u.plan}</Pill>, <b key="ws">{u.ws}</b>, u.c, u.su, <span key="l" className="mut">{u.la}</span>, <Pill key="s" tone={u.st[1]} dot>{u.st[0]}</Pill>,
          <DropMenu key="m" trigger={(o) => <Btn size="sm" variant="ghost" iconOnly icon="moreh" tip="Actions" onClick={o} />} items={[
            { label: "View as this user", icon: "eye", onClick: () => toast(`Viewing as ${u.n} (logged in audit trail)`) },
            { label: "Reset two-step sign-in", icon: "shield", onClick: () => toast("Reset link sent") },
            "divider",
            u.st[0] === "Suspended" ? { label: "Reactivate", icon: "check", onClick: () => setStatus(u.e, ["Active", "ok"]) } : { label: "Suspend user", icon: "x", danger: true, onClick: () => setStatus(u.e, ["Suspended", "err"]) },
          ]} />]} />
    </AdminPage>
  );
}
