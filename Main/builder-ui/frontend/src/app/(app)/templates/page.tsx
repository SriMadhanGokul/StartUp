import { TopBar } from "@/components/shell/Shells";
import { TemplateGallery } from "@/components/TemplateGallery";
import { PageHead } from "@/components/ui/primitives";
import { getTemplateGalleryData } from "@/lib/template-gallery";

export default function TemplatesPage() {
  const { categories, templates } = getTemplateGalleryData();

  return (
    <>
      <TopBar title="Templates" />
      <div className="content col g16">
        <PageHead title="Template gallery" sub="Every template is fully editable. You can change colours, fonts and pages any time." />
        <TemplateGallery templates={templates} categories={categories} fromPath="/templates" />
      </div>
    </>
  );
}
