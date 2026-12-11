import fs from "node:fs";
import path from "node:path";
import type { GalleryCategory, GalleryTemplate, TemplateGalleryCatalog } from "./template-gallery-types";

type RawCategory = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  blurb: string;
};

type RawTemplate = {
  id: string;
  name: string;
  title: string;
  category: string;
  style: string;
  palette: string[];
  description: string;
  sections: string[];
  tags: string[];
  featured?: boolean;
};

/**
 * Locate the external `template-gallery` project directory on disk so we
 * integrate its templates directly without duplicating files into `builder-ui`.
 */
export function resolveTemplateGalleryRoot(): string {
  const candidates = [
    process.env.TEMPLATE_GALLERY_DIR,
    path.resolve(process.cwd(), "../../template-gallery"),
    path.resolve(process.cwd(), "../../../template-gallery"),
    "D:\\Again\\template-gallery",
  ].filter(Boolean) as string[];

  for (const dir of candidates) {
    if (fs.existsSync(/*turbopackIgnore: true*/ path.join(dir, "src", "data", "templates.js"))) {
      return dir;
    }
  }

  throw new Error(
    "Could not locate template-gallery directory. Set TEMPLATE_GALLERY_DIR to its path."
  );
}

export function resolveTemplatesPublicRoot(): string {
  return path.join(resolveTemplateGalleryRoot(), "public", "templates");
}

function parseTemplatesModule(source: string, pages: Record<string, [string, string][]>): {
  categories: RawCategory[];
  templates: RawTemplate[];
} {
  // Strip ESM import/export syntax from templates.js so we can evaluate its data arrays in-process.
  const body = source
    .replace(/^\s*import\s+pages\s+from\s+['"]\.\/pages\.json['"]\s*;?\s*$/m, "")
    .replace(/\bexport\s+const\s+/g, "const ");

  const fn = new Function("pages", `${body}\nreturn { categories, templates };`);
  return fn(pages) as { categories: RawCategory[]; templates: RawTemplate[] };
}

export function getTemplateGalleryData(): TemplateGalleryCatalog {
  const root = resolveTemplateGalleryRoot();
  const dataDir = path.join(root, "src", "data");

  const pagesRaw = fs.readFileSync(/*turbopackIgnore: true*/ path.join(dataDir, "pages.json"), "utf8");
  const pagesMap = JSON.parse(pagesRaw) as Record<string, [string, string][]>;

  const templatesSource = fs.readFileSync(/*turbopackIgnore: true*/ path.join(dataDir, "templates.js"), "utf8");
  const raw = parseTemplatesModule(templatesSource, pagesMap);

  const categoryBySlug = new Map(raw.categories.map((c) => [c.slug, c]));

  const templates: GalleryTemplate[] = raw.templates.map((t, index) => {
    const cat = categoryBySlug.get(t.category);
    const pages = pagesMap[t.id] ?? [["index", "Home"]];
    return {
      id: t.id,
      name: t.name,
      title: t.title,
      category: t.category,
      categoryName: cat?.name ?? t.category,
      categoryShort: cat?.short ?? t.category,
      style: t.style,
      palette: t.palette ?? [],
      description: t.description,
      sections: t.sections ?? [],
      tags: t.tags ?? [],
      featured: Boolean(t.featured),
      plan: index % 4 === 1 ? "Premium" : "Free",
      pages,
      thumbUrl: `/template-assets/${t.id}/thumb.jpg`,
      fullUrl: `/template-assets/${t.id}/full.jpg`,
      demoUrl: `/template-assets/${t.id}/index.html`,
    };
  });

  const categories: GalleryCategory[] = raw.categories.map((c) => ({
    ...c,
    count: templates.filter((t) => t.category === c.slug).length,
  }));

  return { categories, templates };
}

export function getGalleryTemplateById(id: string): GalleryTemplate | undefined {
  return getTemplateGalleryData().templates.find((t) => t.id === id);
}
