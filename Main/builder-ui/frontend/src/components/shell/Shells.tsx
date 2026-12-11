"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Icon, type IconName } from "@/components/ui/Icon";
import { TextInput } from "@/components/ui/primitives";
import { business } from "@/lib/mock";
import { useState } from "react";

type NavItem = [IconName, string, string, string?] | string;

const CUSTOMER: NavItem[] = [
  "Overview", ["home", "Dashboard", "/dashboard"], ["globe", "My Websites", "/websites"], ["grid", "Templates", "/templates"],
  "Website", ["pen", "Edit Website", "/editor"], ["files", "Pages", "/editor#pages"], ["image", "Media Library", "/media"], ["bag", "Products", "/products"],
  ["folder", "Collections", "/collections"], ["book", "Blog", "/blog"], ["inbox", "Enquiries", "/enquiries", "4"],
  "Grow", ["search", "SEO Settings", "/seo"], ["link", "Domains", "/domains"], ["rocket", "Publishing", "/publishing"], ["chart", "Analytics", "/analytics"],
  "Account", ["card", "Billing", "/billing"], ["settings", "Settings", "/settings"],
];
const ADMIN: NavItem[] = [
  "Platform", ["home", "Dashboard", "/admin"], ["users", "Users", "/admin/users"], ["globe", "Websites", "/admin/websites"], ["rocket", "Publishing", "/admin/publishing"], ["link", "Domains", "/admin/domains"],
  "Content", ["grid", "Templates", "/admin/templates"], ["tag", "Categories", "/admin/categories"], ["files", "Page Templates", "/admin/page-templates"], ["blocks", "Section Library", "/admin/sections"], ["puzzle", "Components", "/admin/components"], ["image", "Media", "/admin/media"],
  "Business", ["crown", "Subscriptions", "/admin/subscriptions"], ["card", "Payments", "/admin/payments"], ["cpu", "AI Usage & Cost", "/admin/ai-usage"], ["ticket", "Support Tickets", "/admin/tickets", "12"], ["settings", "Platform Settings", "/admin/settings"],
];

function Logo({ admin }: { admin?: boolean }) {
  return (
    <Link href={admin ? "/admin" : "/dashboard"} className="logo">
      <div className="mk"><Icon name="layers" /></div>Lumora
      {admin && <span className="pill p" style={{ marginLeft: 4, height: 20 }}>Admin</span>}
    </Link>
  );
}

function Sidebar({ admin }: { admin?: boolean }) {
  const path = usePathname();
  const items = admin ? ADMIN : CUSTOMER;
  return (
    <aside className="side">
      <Logo admin={admin} />
      {admin ? <div style={{ height: 12 }} /> : (
        <div className="ws">
          <div className="th">I</div>
          <div className="f1"><div className="b sm">{business.name}</div><div className="xs mut">{business.domain}</div></div>
          <Icon name="chevd" size={14} color="#9A97AE" />
        </div>
      )}
      <nav className="nav" style={{ overflowY: "auto", flex: 1 }}>
        {items.map((it, i) => typeof it === "string"
          ? <div key={i} className="nav-sec">{it}</div>
          : (
            <Link key={i} href={it[2]} className={clsx(isActive(path, it[2], admin) && "on")}>
              <Icon name={it[0]} />{it[1]}{it[3] && <span className="cnt">{it[3]}</span>}
            </Link>
          ))}
      </nav>
      {!admin && (
        <div style={{ borderRadius: 12, background: "var(--p05)", border: "1px solid var(--p2)", padding: "11px 12px", marginTop: 10 }}>
          <div className="row sb"><span className="b sm">Business plan</span><Link href="/billing" className="xs" style={{ color: "var(--p6)", fontWeight: 600 }}>Upgrade</Link></div>
          <div className="xs mut" style={{ margin: "4px 0 7px" }}>3.2 GB of 10 GB storage used</div>
          <div className="pbar"><div style={{ width: "32%" }} /></div>
        </div>
      )}
    </aside>
  );
}

function isActive(path: string, href: string, admin?: boolean) {
  const base = href.split("#")[0];
  if (href.includes("#")) return false;
  if (admin && base === "/admin") return path === "/admin";
  return path === base || path.startsWith(base + "/");
}

export function TopBar({ title, sub, children, admin }: { title: React.ReactNode; sub?: React.ReactNode; children?: React.ReactNode; admin?: boolean }) {
  const [q, setQ] = useState("");
  return (
    <div className="top">
      <div><div className="b md">{title}</div>{sub && <div className="xs mut">{sub}</div>}</div>
      {children}
      <TextInput icon="search" value={q} onChange={setQ} placeholder="Search anything…" style={{ marginLeft: "auto", width: 300 }} />
      {!admin && <Link href="/editor#ai" className="btn aibtn"><Icon name="sparkles" />Ask AI</Link>}
      <button className="btn icon ghost" aria-label="Notifications" style={{ position: "relative" }}>
        <Icon name="bell" size={17} />
        <span style={{ position: "absolute", top: 7, right: 8, width: 7, height: 7, borderRadius: "50%", background: "#EF4444", border: "1.5px solid #fff" }} />
      </button>
      <div className="avatar">{admin ? "SA" : business.owner.initials}</div>
    </div>
  );
}

export function CustomerShell({ children }: { children: React.ReactNode }) {
  return <div className="shell"><Sidebar /><div className="main">{children}</div></div>;
}
export function AdminShell({ children }: { children: React.ReactNode }) {
  return <div className="shell admin"><Sidebar admin /><div className="main">{children}</div></div>;
}
