import Link from "next/link";

const GROUPS: [string, [string, string][]][] = [
  ["Get started", [["Sign up", "/signup"], ["Log in", "/login"], ["Create website", "/onboarding"], ["Business info", "/onboarding/business"], ["Category", "/onboarding/category"], ["Templates", "/onboarding/templates"], ["Template preview", "/onboarding/preview"], ["AI content setup", "/onboarding/content"]]],
  ["Visual editor", [["Editor", "/editor"], ["Preview mode", "/preview"]]],
  ["Customer dashboard", [["Dashboard", "/dashboard"], ["My Websites", "/websites"], ["Template gallery", "/templates"], ["Products", "/products"], ["Collections", "/collections"], ["Media", "/media"], ["Blog", "/blog"], ["Enquiries", "/enquiries"], ["SEO", "/seo"], ["Domains", "/domains"], ["Publishing", "/publishing"], ["Analytics", "/analytics"], ["Billing", "/billing"], ["Settings", "/settings"]]],
  ["Super admin", [["Dashboard", "/admin"], ["Users", "/admin/users"], ["Websites", "/admin/websites"], ["Templates", "/admin/templates"], ["Categories", "/admin/categories"], ["Page templates", "/admin/page-templates"], ["Section library", "/admin/sections"], ["Components", "/admin/components"], ["Media", "/admin/media"], ["Subscriptions", "/admin/subscriptions"], ["Payments", "/admin/payments"], ["AI usage", "/admin/ai-usage"], ["Publishing", "/admin/publishing"], ["Domains", "/admin/domains"], ["Tickets", "/admin/tickets"], ["Settings", "/admin/settings"]]],
];

export default function Home() {
  return (
    <main style={{ maxWidth: 1080, margin: "0 auto", padding: "48px 24px" }} className="col g24">
      <div className="row g12"><div className="logo" style={{ fontSize: 22 }}><div className="mk">L</div>Lumora</div><span className="pill p">Frontend preview</span></div>
      <div><h1 style={{ fontSize: 28 }}>All screens</h1><div className="mut md" style={{ marginTop: 4 }}>Every screen from the design mockups, running with sample data.</div></div>
      {GROUPS.map(([g, links]) => (
        <section key={g} className="card" style={{ padding: 20 }}>
          <h2 style={{ marginBottom: 12 }}>{g}</h2>
          <div className="row wrap g8">{links.map(([l, h]) => <Link key={h} href={h} className="btn">{l}</Link>)}</div>
        </section>
      ))}
    </main>
  );
}
