import type { IconName } from "@/components/ui/Icon";

export type Device = "desktop" | "tablet" | "mobile";
export type BlockType =
  | "header" | "hero" | "features" | "products" | "about" | "stats" | "testimonials" | "gallery" | "faq"
  | "newsletter" | "contact" | "pageHeading" | "blogList" | "shopGrid" | "productInfo" | "postHeader" | "legal" | "footer";

export type SectionStyle = {
  bg: "theme" | "light" | "dark" | "accent" | "white";
  align: "left" | "center";
  space: "S" | "M" | "L";
  headingSize: "S" | "M" | "L" | "XL";
  corners: "square" | "soft" | "arch";
  borderBelow: boolean;
};
export type SectionAdvanced = { anchor: string; fadeIn: boolean; perRow: { desktop: number; tablet: number; mobile: number } };

export type ButtonItem = { label: string; link: string; style: "solid" | "outline" };
export type ListItem = { title: string; text?: string; icon?: IconName };

/** Content is a loose bag of values; each block declares which keys it edits in `fields`. */
export type SectionContent = Record<string, string | boolean | string[] | ButtonItem[] | ListItem[] | undefined>;

export type Section = {
  id: string;
  type: BlockType;
  name: string;
  hidden: boolean;
  devices: Record<Device, boolean>;
  content: SectionContent;
  style: SectionStyle;
  advanced: SectionAdvanced;
};

export type Page = {
  id: string;
  name: string;
  path: string;
  icon: IconName;
  status: "published" | "draft";
  showOnSite: boolean;
  inMenu: boolean;
  inFooter: boolean;
  kind: "static" | "smart";
  usedBy?: string;
  seoTitle: string;
  seoDescription: string;
  sections: Section[];
};

export type MenuItem = {
  id: string;
  label: string;
  type: "Page" | "Collection" | "Product" | "Blog" | "Web link";
  target: string;
  newTab: boolean;
  highlight: boolean;
  children: MenuItem[];
};

export type Theme = { palette: string; font: string; button: "square" | "rounded" | "pill" };

export type SiteDoc = {
  pages: Page[];
  theme: Theme;
  menus: { main: MenuItem[]; footer: MenuItem[]; style: "centred" | "left" | "burger" };
  settings: { cookieNotice: boolean; languages: string; password: boolean };
};

export type FieldDef =
  | { key: string; label: string; type: "text"; hint?: string; ai?: boolean }
  | { key: string; label: string; type: "textarea"; hint?: string; ai?: boolean }
  | { key: string; label: string; type: "images"; hint?: string }
  | { key: string; label: string; type: "buttons" }
  | { key: string; label: string; type: "items"; hint?: string }
  | { key: string; label: string; type: "toggle"; hint?: string }
  | { key: string; label: string; type: "linked"; icon: IconName };
