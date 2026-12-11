export type GalleryCategory = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  blurb: string;
  count: number;
};

export type GalleryTemplate = {
  id: string;
  name: string;
  title: string;
  category: string;
  categoryName: string;
  categoryShort: string;
  style: string;
  palette: string[];
  description: string;
  sections: string[];
  tags: string[];
  featured: boolean;
  plan: "Free" | "Premium";
  pages: [string, string][];
  thumbUrl: string;
  fullUrl: string;
  demoUrl: string;
};

export type TemplateGalleryCatalog = {
  categories: GalleryCategory[];
  templates: GalleryTemplate[];
};
