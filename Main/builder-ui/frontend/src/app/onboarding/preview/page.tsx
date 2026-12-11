import { Suspense } from "react";
import { getTemplateGalleryData } from "@/lib/template-gallery";
import { TemplatePreviewClient } from "./TemplatePreviewClient";

export default function TemplatePreviewPage() {
  const { templates } = getTemplateGalleryData();

  return (
    <Suspense fallback={<div className="col" style={{ height: "100vh", alignItems: "center", justifyContent: "center" }}>Loading template preview…</div>}>
      <TemplatePreviewClient templates={templates} />
    </Suspense>
  );
}
