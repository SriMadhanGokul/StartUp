/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { Pill, Seg, TextInput } from "@/components/ui/primitives";
import type { GalleryCategory, GalleryTemplate } from "@/lib/template-gallery-types";

export const SELECTED_TEMPLATE_STORAGE_KEY = "lumora.selectedTemplate";

function rememberSelectedTemplate(t: GalleryTemplate) {
  try {
    localStorage.setItem(
      SELECTED_TEMPLATE_STORAGE_KEY,
      JSON.stringify({ id: t.id, name: t.name, title: t.title, category: t.categoryName, pages: t.pages })
    );
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

/** Template marketplace grid with category chips, search and Free/Premium filter. */
export function TemplateGallery({
  templates,
  categories,
  useHref = "/onboarding/content",
  previewHref = "/onboarding/preview",
  fromPath = "/templates",
}: {
  templates: GalleryTemplate[];
  categories: GalleryCategory[];
  useHref?: string;
  previewHref?: string;
  fromPath?: string;
}) {
  const [cat, setCat] = useState("all");
  const [plan, setPlan] = useState<"all" | "free" | "premium">("all");
  const [q, setQ] = useState("");
  const [hover, setHover] = useState<string | null>(null);

  const shown = useMemo(() => {
    const query = q.trim().toLowerCase();
    return templates.filter((t) => {
      if (cat !== "all" && t.category !== cat) return false;
      if (plan !== "all" && t.plan.toLowerCase() !== plan) return false;
      if (!query) return true;
      return (
        t.name.toLowerCase().includes(query) ||
        t.title.toLowerCase().includes(query) ||
        t.categoryName.toLowerCase().includes(query) ||
        t.style.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        t.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [templates, cat, plan, q]);

  const activeHover = hover ?? shown[0]?.id ?? null;

  return (
    <div className="col g16">
      <div className="row g8 wrap" style={{ justifyContent: "space-between", alignItems: "center", marginTop: -4 }}>
        <div className="xs mut">
          Showing <b style={{ color: "var(--ink)" }}>{shown.length}</b> of {templates.length} templates
        </div>
        <div className="row g8">
          <TextInput icon="search" value={q} onChange={setQ} placeholder="Search templates" style={{ width: 250 }} />
          <Seg
            value={plan}
            onChange={setPlan}
            options={[
              { value: "all", label: "All" },
              { value: "free", label: "Free" },
              { value: "premium", label: "Premium", icon: "crown" },
            ]}
          />
        </div>
      </div>

      <div className="row g6 wrap">
        <button onClick={() => setCat("all")} className={clsx("chip-btn", cat === "all" && "on")}>
          All <span>{templates.length}</span>
        </button>
        {categories
          .filter((c) => c.count > 0)
          .map((c) => (
            <button key={c.slug} onClick={() => setCat(c.slug)} className={clsx("chip-btn", cat === c.slug && "on")}>
              {c.name} <span>{c.count}</span>
            </button>
          ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 18 }}>
        {shown.map((t) => {
          const isHovered = activeHover === t.id;
          const previewUrl = `${previewHref}?template=${encodeURIComponent(t.id)}&from=${encodeURIComponent(fromPath)}`;
          const useUrl = `${useHref}?template=${encodeURIComponent(t.id)}`;

          return (
            <div
              key={t.id}
              className="card"
              style={{
                overflow: "hidden",
                position: "relative",
                boxShadow: isHovered ? "0 0 0 2px var(--p), var(--sh2)" : undefined,
              }}
              onMouseEnter={() => setHover(t.id)}
              onMouseLeave={() => setHover(null)}
            >
              {t.featured && (
                <span style={{ position: "absolute", top: 22, left: 22, zIndex: 3 }}>
                  <Pill tone="ok" icon="sparkles">Best match</Pill>
                </span>
              )}
              <div style={{ height: 196, padding: "14px 14px 0", background: "#F5F3FA", position: "relative", overflow: "hidden" }}>
                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "8px 8px 0 0",
                    height: "100%",
                    overflow: "hidden",
                    boxShadow: "0 4px 18px rgba(22,18,43,.10)",
                  }}
                >
                  <img
                    src={t.thumbUrl}
                    alt={`${t.name} — ${t.title}`}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }}
                  />
                </div>
                <div
                  style={{
                    position: "absolute",
                    right: 16,
                    bottom: -10,
                    width: 62,
                    height: 118,
                    borderRadius: 12,
                    background: "#fff",
                    border: "3px solid #1F1A33",
                    overflow: "hidden",
                    boxShadow: "0 8px 20px rgba(0,0,0,.18)",
                  }}
                >
                  <img
                    src={t.fullUrl}
                    alt=""
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }}
                  />
                </div>
                {isHovered && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(22,18,43,.45)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      zIndex: 4,
                    }}
                  >
                    <Link href={previewUrl} className="btn">
                      <Icon name="eye" size={14} />View Demo
                    </Link>
                    <Link href={useUrl} className="btn pr" onClick={() => rememberSelectedTemplate(t)}>
                      Use This Template
                    </Link>
                  </div>
                )}
              </div>
              <div className="row sb" style={{ padding: "12px 14px 14px", gap: 10 }}>
                <div style={{ minWidth: 0 }}>
                  <div className="b md" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {t.name}
                  </div>
                  <div className="xs mut" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {t.categoryShort} · {t.pages.length} pages · {t.style}
                  </div>
                </div>
                {t.plan === "Free" ? <Pill>Free</Pill> : <Pill tone="p" icon="crown">Premium</Pill>}
              </div>
            </div>
          );
        })}
      </div>
      {!shown.length && <div className="card mut" style={{ padding: 40, textAlign: "center" }}>No templates match your filters.</div>}
    </div>
  );
}
