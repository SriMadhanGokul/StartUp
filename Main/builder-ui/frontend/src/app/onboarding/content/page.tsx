import { Suspense } from "react";
import { getTemplateGalleryData } from "@/lib/template-gallery";
import { ContentSetupClient } from "./ContentSetupClient";

export default function ContentSetupPage() {
  const { templates } = getTemplateGalleryData();

  return (
    <Suspense fallback={<div className="col" style={{ height: "100vh", alignItems: "center", justifyContent: "center" }}>Loading…</div>}>
      <ContentSetupClient templates={templates} />
    </Suspense>
  );
}
