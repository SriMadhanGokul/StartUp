"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { SELECTED_TEMPLATE_STORAGE_KEY } from "@/components/TemplateGallery";
import { Icon } from "@/components/ui/Icon";
import { Pill, Seg } from "@/components/ui/primitives";
import type { Device } from "@/editor/types";
import type { GalleryTemplate } from "@/lib/template-gallery-types";

export function TemplatePreviewClient({ templates }: { templates: GalleryTemplate[] }) {
  const searchParams = useSearchParams();
  const templateId = searchParams.get("template");
  const fromParam = searchParams.get("from");
  const backHref = fromParam === "/templates" ? "/templates" : "/onboarding/templates";

  const t = templates.find((x) => x.id === templateId) ?? templates[0];
  const pages = t.pages.length ? t.pages : ([["index", "Home"]] as [string, string][]);

  const [device, setDevice] = useState<Device>("desktop");
  const [pageSlug, setPageSlug] = useState("index");
  const frameRef = useRef<HTMLIFrameElement | null>(null);

  const activeSlug = pages.some(([slug]) => slug === pageSlug) ? pageSlug : pages[0][0];
  const frameSrc = `/template-assets/${t.id}/${activeSlug}.html`;
  const widths: Record<Device, string> = { desktop: "100%", tablet: "768px", mobile: "390px" };

  const handleFrameLoad = () => {
    try {
      const pathname = frameRef.current?.contentWindow?.location.pathname ?? "";
      const file = pathname.split("/").pop()?.replace(/\.html$/i, "") || "index";
      if (pages.some(([slug]) => slug === file)) {
        setPageSlug(file);
      }
    } catch {
      // Ignore cross-origin errors.
    }
  };

  const handleUseTemplate = () => {
    try {
      localStorage.setItem(
        SELECTED_TEMPLATE_STORAGE_KEY,
        JSON.stringify({ id: t.id, name: t.name, title: t.title, category: t.categoryName, pages: t.pages })
      );
    } catch {
      // Ignore storage errors.
    }
  };

  return (
    <div className="col" style={{ height: "100vh" }}>
      <header className="etop">
        <Link href={backHref} className="btn ghost">
          <Icon name="chevl" size={15} />Back to templates
        </Link>
        <div className="vsep" />
        <div>
          <div className="b md">{t.name}</div>
          <div className="xs mut">{t.categoryName} · {t.plan} template</div>
        </div>
        <div className="row g8 f1" style={{ justifyContent: "center" }}>
          <label className="inp" style={{ height: 34, width: 190 }}>
            <Icon name="file" size={14} color="#7C3AED" />
            <select value={activeSlug} onChange={(e) => setPageSlug(e.target.value)} aria-label="Choose page">
              {pages.map(([slug, label]) => (
                <option key={slug} value={slug}>{label}</option>
              ))}
            </select>
          </label>
          <Seg
            value={device}
            onChange={setDevice}
            options={[
              { value: "desktop", label: "Desktop", icon: "monitor" },
              { value: "tablet", label: "Tablet", icon: "tablet" },
              { value: "mobile", label: "Mobile", icon: "phone" },
            ]}
          />
          <a href={frameSrc} target="_blank" rel="noreferrer" className="btn sm">
            Open tab ↗
          </a>
        </div>
        <Link href={`/onboarding/content?template=${encodeURIComponent(t.id)}`} className="btn pr" onClick={handleUseTemplate}>
          Use This Template<Icon name="chevr" size={14} />
        </Link>
      </header>

      <div className="row f1" style={{ minHeight: 0, alignItems: "stretch" }}>
        <div
          className="f1"
          style={{
            background: "#EFECF6",
            padding: device === "desktop" ? "16px 20px" : "20px 28px",
            overflow: "auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "stretch",
          }}
        >
          <iframe
            ref={frameRef}
            key={`${t.id}-${activeSlug}`}
            src={frameSrc}
            onLoad={handleFrameLoad}
            title={`${t.name} live preview`}
            style={{
              width: widths[device],
              maxWidth: "100%",
              height: "100%",
              minHeight: 640,
              background: "#fff",
              borderRadius: device === "mobile" ? 30 : 12,
              boxShadow: "0 18px 50px rgba(40,20,90,.14)",
              border: device === "mobile" ? "9px solid #16122B" : "1px solid var(--line)",
            }}
          />
        </div>

        <aside className="col g14" style={{ width: 310, background: "#fff", borderLeft: "1px solid var(--line)", padding: 20, overflowY: "auto" }}>
          <div className="row g8 wrap">
            {t.plan === "Free" ? <Pill>Free</Pill> : <Pill tone="p" icon="crown">Premium</Pill>}
            <Pill tone="ok">{t.style}</Pill>
            <Pill>{t.categoryShort}</Pill>
          </div>
          <div>
            <h2 style={{ fontSize: 18 }}>{t.name}</h2>
            <div className="xs b" style={{ color: "var(--p6)", marginTop: 2 }}>{t.title}</div>
            <div className="sm mut" style={{ lineHeight: 1.55, marginTop: 6 }}>{t.description}</div>
          </div>
          <div className="divider" />
          <div className="b sm">Included pages ({pages.length})</div>
          <div className="row wrap g6">
            {pages.map(([slug, label]) => (
              <button
                key={slug}
                onClick={() => setPageSlug(slug)}
                className={`pill ${activeSlug === slug ? "p" : "gr"}`}
                style={{ border: "none" }}
              >
                {label}
              </button>
            ))}
          </div>
          {t.sections.length > 0 && (
            <>
              <div className="b sm">Homepage sections</div>
              <div className="row wrap g6">
                {t.sections.map((sec) => (
                  <Pill key={sec}>{sec}</Pill>
                ))}
              </div>
            </>
          )}
          {t.palette.length > 0 && (
            <>
              <div className="b sm">Colour palette</div>
              <div className="row g8 wrap">
                {t.palette.map((color) => (
                  <div
                    key={color}
                    title={color}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: color,
                      border: "1px solid rgba(22,18,43,.15)",
                    }}
                  />
                ))}
              </div>
            </>
          )}
          <div className="f1" />
          <Link
            href={`/onboarding/content?template=${encodeURIComponent(t.id)}`}
            className="btn pr"
            style={{ justifyContent: "center", height: 42 }}
            onClick={handleUseTemplate}
          >
            Use This Template
          </Link>
        </aside>
      </div>
    </div>
  );
}
