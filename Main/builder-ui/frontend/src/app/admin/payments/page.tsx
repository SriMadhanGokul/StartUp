"use client";
import { useState } from "react";
import { AdminPage, SearchTable, Who } from "@/components/admin";
import { Btn, DropMenu, Pill, Stat, toast, type Tone } from "@/components/ui/primitives";

const SEED: { id: string; n: string; e: string; a: string; m: string; p: string; st: [string, Tone]; d: string }[] = [
  { id: "pay_8Kx21", n: "Priya Soni", e: "Business · yearly", a: "₹17,988", m: "Visa ••4821", p: "Razorpay", st: ["Succeeded", "ok"], d: "Today 9:12" },
  { id: "pay_8Kx1Z", n: "Rahul Mehta", e: "Growth → Business", a: "₹1,499", m: "UPI", p: "Razorpay", st: ["Failed", "err"], d: "Today 8:51" },
  { id: "pay_8Kx0P", n: "Daniel Okafor", e: "Premium · monthly", a: "$42.00", m: "Mastercard ••1290", p: "Stripe", st: ["Succeeded", "ok"], d: "Today 7:30" },
  { id: "pay_8KwZa", n: "Mei Lin Tan", e: "Growth · monthly", a: "S$11.00", m: "Visa ••0042", p: "Stripe", st: ["Succeeded", "ok"], d: "Yesterday" },
  { id: "pay_8KwY4", n: "Tom Becker", e: "Domain renewal", a: "€12.00", m: "PayPal", p: "PayPal", st: ["Refunded", "blue"], d: "Yesterday" },
  { id: "pay_8KwX9", n: "Aisha Rahman", e: "Growth · yearly", a: "AED 312", m: "Visa ••7781", p: "Stripe", st: ["Succeeded", "ok"], d: "10 Nov" },
];

export default function PaymentsAdmin() {
  const [rows, setRows] = useState(SEED);
  const set = (id: string, st: [string, Tone]) => setRows((r) => r.map((x) => (x.id === id ? { ...x, st } : x)));
  return (
    <AdminPage title="Payment Management" sub="All transactions across payment providers" actions={<Btn icon="settings">Payment providers</Btn>}>
      <div className="row g16 wrap"><Stat label="Collected (30d)" value="$196.8K" note="↑ 10.4%" trend="up" /><Stat label="Successful payments" value="18,402" note="97.1% success rate" /><Stat label="Failed payments" value="541" note="312 recovered by retry" /><Stat label="Refunds" value="$2.1K" note="1.1% of revenue" /></div>
      <SearchTable rows={rows} total="18,943" placeholder="Search payment ID or customer" filters={["Status", "Provider", "Date"]} match={(r) => r.id + r.n}
        head={["ID", "Customer", "Amount", "Method", "Provider", "Status", "Date", ""]}
        render={(r, i) => [<span key="i" className="code">{r.id}</span>, <Who key="w" name={r.n} sub={r.e} i={i} />, <b key="a">{r.a}</b>, r.m, r.p, <Pill key="s" tone={r.st[1]}>{r.st[0]}</Pill>, <span key="d" className="mut">{r.d}</span>,
          <DropMenu key="m" trigger={(o) => <Btn size="sm" variant="ghost" iconOnly icon="moreh" tip="Actions" onClick={o} />} items={r.st[0] === "Failed"
            ? [{ label: "Retry payment", icon: "refresh", onClick: () => { set(r.id, ["Succeeded", "ok"]); toast("Payment retried successfully"); } }]
            : [{ label: "Refund", icon: "refresh", danger: true, onClick: () => { set(r.id, ["Refunded", "blue"]); toast("Refund issued"); } }]} />]} />
    </AdminPage>
  );
}
