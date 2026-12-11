import type { IconName } from "@/components/ui/Icon";
import type { BlockType, FieldDef, Section, SectionContent, SectionStyle } from "./types";

/**
 * Component registry: every section type the editor knows about.
 * The right panel is generated from `fields`, so admins can add templates that use
 * these blocks without any frontend change.
 */
export type BlockDef = {
  type: BlockType;
  name: string;
  icon: IconName;
  group: "Hero banners" | "About & story" | "Products" | "Testimonials" | "Gallery" | "FAQ" | "Contact & forms" | "Newsletter" | "Features" | "Page parts" | "Smart";
  description: string;
  fields: FieldDef[];
  defaults: SectionContent;
  style?: Partial<SectionStyle>;
  inLibrary?: boolean;
};

const btns = (a: string, b?: string) => [
  { label: a, link: "Shop page", style: "solid" as const },
  ...(b ? [{ label: b, link: "Contact page", style: "outline" as const }] : []),
];

export const REGISTRY: Record<BlockType, BlockDef> = {
  header: { type: "header", name: "Header & Menu", icon: "menu", group: "Page parts", description: "Logo, menu, search and cart",
    fields: [{ key: "logoText", label: "Logo text", type: "text" }, { key: "showSearch", label: "Show search", type: "toggle" }, { key: "showCart", label: "Show cart", type: "toggle" }],
    defaults: { logoText: "Ivy & Gold", showSearch: true, showCart: true } },
  hero: { type: "hero", name: "Hero Banner", icon: "image", group: "Hero banners", description: "Big headline with photos and buttons", inLibrary: true,
    fields: [
      { key: "eyebrow", label: "Small heading above title", type: "text" },
      { key: "title", label: "Main heading", type: "textarea", ai: true },
      { key: "text", label: "Description", type: "textarea", hint: "A short sentence that tells visitors what you sell.", ai: true },
      { key: "images", label: "Banner images", type: "images" },
      { key: "buttons", label: "Buttons", type: "buttons" },
    ],
    defaults: { eyebrow: "NEW · THE HERITAGE EDIT 2026", title: "Timeless pieces, crafted to be treasured", text: "Handcrafted 22k gold and ethically sourced diamonds, designed in Jaipur and made to last a lifetime.", images: ["neck:a", "ring:e"], buttons: btns("Shop the Collection", "Book a Consultation") },
    style: { bg: "theme", corners: "arch" } },
  features: { type: "features", name: "Features", icon: "star", group: "Features", description: "4 short promises with icons", inLibrary: true,
    fields: [{ key: "items", label: "Features", type: "items", hint: "Keep each one short." }],
    defaults: { items: [
      { title: "Master Craftsmanship", text: "Three generations of artisans", icon: "crown" },
      { title: "Certified Purity", text: "Hallmarked gold & IGI diamonds", icon: "shield" },
      { title: "Lifetime Exchange", text: "Full value on upgrades", icon: "refresh" },
      { title: "Insured Delivery", text: "Across India in 3–5 days", icon: "truck" },
    ] }, style: { bg: "white" } },
  products: { type: "products", name: "Featured Products", icon: "bag", group: "Products", description: "Grid of products from your store", inLibrary: true,
    fields: [{ key: "eyebrow", label: "Small heading", type: "text" }, { key: "title", label: "Heading", type: "text", ai: true }, { key: "source", label: "Products shown", type: "linked", icon: "bag" }, { key: "showPrice", label: "Show prices", type: "toggle" }],
    defaults: { eyebrow: "CURATED FOR YOU", title: "Featured Pieces", source: "Featured products", showPrice: true } },
  about: { type: "about", name: "About Section", icon: "book", group: "About & story", description: "Photo with your story", inLibrary: true,
    fields: [{ key: "eyebrow", label: "Small heading", type: "text" }, { key: "title", label: "Heading", type: "textarea", ai: true }, { key: "text", label: "Your story", type: "textarea", ai: true }, { key: "images", label: "Photo", type: "images" }, { key: "buttons", label: "Button", type: "buttons" }],
    defaults: { eyebrow: "OUR STORY · SINCE 1987", title: "Three generations of goldsmiths, one promise.", text: "What began as a small workshop in Johari Bazaar is now a family atelier creating heirloom jewellery for over 40,000 families across India.", images: ["bang:f"], buttons: [{ label: "Visit Our Atelier", link: "About page", style: "solid" }] } },
  stats: { type: "stats", name: "Key numbers", icon: "chart", group: "About & story", description: "3 big numbers", inLibrary: true,
    fields: [{ key: "items", label: "Numbers", type: "items" }],
    defaults: { items: [{ title: "38+", text: "Years of craftsmanship" }, { title: "40,000+", text: "Happy families" }, { title: "100%", text: "Hallmarked gold" }] }, style: { bg: "white" } },
  testimonials: { type: "testimonials", name: "Testimonials", icon: "msg", group: "Testimonials", description: "Customer reviews with stars", inLibrary: true,
    fields: [{ key: "title", label: "Heading", type: "text" }, { key: "items", label: "Reviews", type: "items", hint: "Customer name and what they said." }],
    defaults: { title: "Loved by our customers", items: [
      { title: "Ananya R.", text: "My bridal set was beyond what I imagined. Every detail was perfect." },
      { title: "Kavya N.", text: "Beautiful packaging and the earrings are even prettier in person." },
      { title: "Rohit M.", text: "Helped me pick the perfect engagement ring within my budget." },
    ] } },
  gallery: { type: "gallery", name: "Gallery", icon: "grid", group: "Gallery", description: "Photo grid", inLibrary: true,
    fields: [{ key: "title", label: "Heading", type: "text" }, { key: "images", label: "Photos", type: "images", hint: "Drag to reorder." }, { key: "captions", label: "Show captions", type: "toggle" }],
    defaults: { title: "From our atelier", images: ["neck:a", "ear:d", "ring:e", "bang:f", "neck:b"], captions: false } },
  faq: { type: "faq", name: "FAQ", icon: "help", group: "FAQ", description: "Questions and answers", inLibrary: true,
    fields: [{ key: "title", label: "Heading", type: "text" }, { key: "items", label: "Questions", type: "items" }],
    defaults: { title: "Frequently asked questions", items: [
      { title: "Is all your gold BIS hallmarked?", text: "Yes, every gold piece carries a BIS hallmark." },
      { title: "Do you offer lifetime exchange?", text: "Yes, at full gold value on upgrades." },
      { title: "How do I find my ring size?", text: "Use our printable ring sizer or visit the store." },
    ] } },
  newsletter: { type: "newsletter", name: "Newsletter", icon: "mail", group: "Newsletter", description: "Collect customer emails", inLibrary: true,
    fields: [{ key: "title", label: "Heading", type: "text", ai: true }, { key: "text", label: "Short text", type: "text" }, { key: "buttonLabel", label: "Button text", type: "text" }],
    defaults: { title: "Join the Ivy & Gold circle", text: "Early access to new collections and private events.", buttonLabel: "Subscribe" }, style: { bg: "dark" } },
  contact: { type: "contact", name: "Contact Form", icon: "mail", group: "Contact & forms", description: "Form with address and hours", inLibrary: true,
    fields: [{ key: "title", label: "Form heading", type: "text" }, { key: "address", label: "Address", type: "textarea" }, { key: "hours", label: "Opening hours", type: "textarea" }, { key: "buttonLabel", label: "Button text", type: "text" }],
    defaults: { title: "Send us a message", address: "14 Johari Bazaar, Jaipur, Rajasthan 302003", hours: "Mon – Sat · 11:00 am – 8:00 pm\nSunday · by appointment", buttonLabel: "Send Message" } },
  pageHeading: { type: "pageHeading", name: "Page heading", icon: "type", group: "Page parts", description: "Title at the top of a page", inLibrary: true,
    fields: [{ key: "eyebrow", label: "Small heading", type: "text" }, { key: "title", label: "Title", type: "text", ai: true }, { key: "text", label: "Short text", type: "text" }],
    defaults: { eyebrow: "", title: "Page title", text: "" }, style: { bg: "theme", align: "center" } },
  blogList: { type: "blogList", name: "Article list", icon: "book", group: "Smart", description: "Your latest blog posts",
    fields: [{ key: "source", label: "Articles", type: "linked", icon: "pen" }, { key: "showDate", label: "Show date", type: "toggle" }],
    defaults: { source: "Latest blog posts", showDate: true } },
  shopGrid: { type: "shopGrid", name: "Product grid", icon: "grid", group: "Smart", description: "All products with filters",
    fields: [{ key: "source", label: "Products", type: "linked", icon: "bag" }, { key: "showFilters", label: "Show collection filters", type: "toggle" }, { key: "saleBadge", label: "Show “Sale” badge", type: "toggle" }],
    defaults: { source: "All products", showFilters: true, saleBadge: true } },
  productInfo: { type: "productInfo", name: "Product info & buy", icon: "bag", group: "Smart", description: "Photos, price, sizes and Add to Bag",
    fields: [
      { key: "name", label: "Product name", type: "linked", icon: "type" }, { key: "price", label: "Price & sale price", type: "linked", icon: "dollar" },
      { key: "variants", label: "Variants (ring size)", type: "linked", icon: "tag" }, { key: "stock", label: "Stock status", type: "linked", icon: "box" },
      { key: "buttonLabel", label: "Button text", type: "text" }, { key: "saveBadge", label: "Show “You save” badge", type: "toggle" }, { key: "delivery", label: "Show delivery estimate", type: "toggle" },
    ],
    defaults: { name: "", price: "", variants: "", stock: "", buttonLabel: "Add to Bag", saveBadge: true, delivery: true } },
  postHeader: { type: "postHeader", name: "Article header", icon: "type", group: "Smart", description: "Title, author and date of a post",
    fields: [{ key: "category", label: "Category", type: "linked", icon: "tag" }, { key: "postTitle", label: "Post title", type: "linked", icon: "type" }, { key: "author", label: "Author", type: "linked", icon: "user" }, { key: "date", label: "Publish date", type: "linked", icon: "clock" }, { key: "readTime", label: "Show reading time", type: "toggle" }],
    defaults: { category: "", postTitle: "", author: "", date: "", readTime: true }, style: { bg: "theme", align: "center" } },
  legal: { type: "legal", name: "Legal text", icon: "shield", group: "Page parts", description: "Policy text with contents list",
    fields: [{ key: "updated", label: "Last updated", type: "text" }, { key: "body", label: "Text", type: "textarea", ai: true }],
    defaults: { updated: "1 November 2026", body: "" } },
  footer: { type: "footer", name: "Footer", icon: "menu", group: "Page parts", description: "Links and copyright",
    fields: [{ key: "copyright", label: "Copyright text", type: "text" }],
    defaults: { copyright: "© 2026 Ivy & Gold Jewellery" }, style: { bg: "dark" } },
};

export const DEFAULT_STYLE: SectionStyle = { bg: "light", align: "left", space: "M", headingSize: "L", corners: "soft", borderBelow: false };

let n = 0;
// performance.now() (not Date.now) keeps prerendering deterministic-safe in Next.js.
export const uid = (p = "s") => `${p}${(n++).toString(36)}${Math.round(performance.now() * 1000).toString(36)}`;

export function makeSection(type: BlockType, content: SectionContent = {}, name?: string): Section {
  const def = REGISTRY[type];
  return {
    id: uid(),
    type,
    name: name ?? def.name,
    hidden: false,
    devices: { desktop: true, tablet: true, mobile: true },
    content: structuredClone({ ...def.defaults, ...content }),
    style: { ...DEFAULT_STYLE, ...def.style },
    advanced: { anchor: "", fadeIn: true, perRow: { desktop: 4, tablet: 2, mobile: 1 } },
  };
}

export const PALETTES = [
  { id: "heritage", name: "Heritage Gold", accent: "#B08A3E", ink: "#231C17", bg: "#FBF6EF", deep: "#7B1E3A", paper: "#FFFCF8" },
  { id: "rose", name: "Rosé Blush", accent: "#B76E79", ink: "#3F2A2E", bg: "#FDF6F3", deep: "#E8C4B8", paper: "#FFFBFA" },
  { id: "noir", name: "Midnight Noir", accent: "#C9A55A", ink: "#0F0E0D", bg: "#F4EFE8", deep: "#1F1B18", paper: "#FFFCF8" },
  { id: "temple", name: "Temple Green", accent: "#8A9A7B", ink: "#2F3B2A", bg: "#F7F3EA", deep: "#D9B26A", paper: "#FFFDF8" },
] as const;
export const FONTS = [
  { id: "playfair", name: "Playfair Display", desc: "Headings · body in Jakarta Sans", serif: true },
  { id: "modern", name: "Modern Sans", desc: "Clean and minimal", serif: false },
] as const;
