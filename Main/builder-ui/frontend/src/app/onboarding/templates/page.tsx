import { Wizard } from "@/components/Wizard";
import { TemplateGallery } from "@/components/TemplateGallery";
import { getTemplateGalleryData } from "@/lib/template-gallery";

export default function OnboardingTemplatesPage() {
  const { categories, templates } = getTemplateGalleryData();

  return (
    <Wizard step={3} back="/onboarding/category">
      <div className="col g12" style={{ width: 1180, maxWidth: "100%", paddingBottom: 20 }}>
        <div>
          <h1>Pick a design you love</h1>
          <div className="mut" style={{ marginTop: 4 }}>Every template is fully editable. You can change colours, fonts and pages any time.</div>
        </div>
        <TemplateGallery templates={templates} categories={categories} fromPath="/onboarding/templates" />
      </div>
    </Wizard>
  );
}
