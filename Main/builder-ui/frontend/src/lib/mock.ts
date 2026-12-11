import type { JewelKind, JewelTone } from "@/components/ui/Jewel";

/** Sample data for the demo workspace. Replace with API calls when the backend is ready. */
export const business = {
  name: "Ivy & Gold Jewellery",
  domain: "ivyandgold.com",
  subdomain: "ivyandgold.lumora.site",
  owner: { name: "Priya Soni", initials: "PS", email: "priya@ivyandgold.com" },
  phone: "+91 98290 41122",
  address: "14 Johari Bazaar, Jaipur, Rajasthan 302003",
};

export type Product = {
  id: string; name: string; sku: string; category: string; price: number; salePrice?: number; stock: number;
  visible: boolean; featured: boolean; kind: JewelKind; tone: JewelTone; description: string; sizes?: string[];
};
export const products: Product[] = [
  { id: "p1", name: "Aria Solitaire Ring", sku: "IG-R-1021", category: "Rings", price: 54000, salePrice: 48900, stock: 14, visible: true, featured: true, kind: "ring", tone: "a", description: "A 0.5 ct round brilliant diamond set in 18k yellow gold, with a slim comfort-fit band. Perfect for proposals.", sizes: ["12", "14", "16"] },
  { id: "p2", name: "Pearl Drop Earrings", sku: "IG-E-0412", category: "Earrings", price: 18500, stock: 32, visible: true, featured: true, kind: "ear", tone: "d", description: "Freshwater pearls on hand-polished 22k gold hooks." },
  { id: "p3", name: "Twin Kada Bangles", sku: "IG-B-0207", category: "Bangles", price: 112000, stock: 3, visible: true, featured: true, kind: "bang", tone: "f", description: "A pair of traditional 22k gold kadas with a soft satin finish." },
  { id: "p4", name: "Ruby Teardrop Pendant", sku: "IG-P-0330", category: "Necklaces", price: 36200, stock: 9, visible: true, featured: true, kind: "neck", tone: "b", description: "A teardrop ruby framed in gold on a fine 18-inch chain." },
  { id: "p5", name: "Midnight Halo Ring", sku: "IG-R-1044", category: "Rings", price: 72400, stock: 0, visible: false, featured: false, kind: "ring", tone: "e", description: "A halo of pavé diamonds around a central stone, set in black rhodium." },
  { id: "p6", name: "Silver Moon Studs", sku: "IG-E-0418", category: "Earrings", price: 6900, stock: 58, visible: true, featured: false, kind: "ear", tone: "c", description: "Everyday sterling silver studs with a moonstone centre." },
  { id: "p7", name: "Lakshmi Temple Necklace", sku: "IG-N-0115", category: "Necklaces", price: 245000, stock: 4, visible: true, featured: false, kind: "neck", tone: "a", description: "A handcrafted temple necklace in 22k gold with Lakshmi motifs." },
];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export const collections = [
  { id: "c1", name: "Engagement Rings", count: 14, mode: "Smart (auto)", visible: true, kind: "ring" as JewelKind, tone: "a" as JewelTone },
  { id: "c2", name: "Everyday Earrings", count: 22, mode: "Manual", visible: true, kind: "ear" as JewelKind, tone: "d" as JewelTone },
  { id: "c3", name: "Bridal Edit", count: 31, mode: "Manual", visible: true, kind: "bang" as JewelKind, tone: "f" as JewelTone },
  { id: "c4", name: "Heritage Necklaces", count: 9, mode: "Manual", visible: true, kind: "neck" as JewelKind, tone: "b" as JewelTone },
  { id: "c5", name: "Under ₹25,000", count: 18, mode: "Smart (auto)", visible: false, kind: "ring" as JewelKind, tone: "e" as JewelTone },
  { id: "c6", name: "Silver & Platinum", count: 12, mode: "Manual", visible: true, kind: "ear" as JewelKind, tone: "c" as JewelTone },
];

export const posts = [
  { id: "b1", title: "How to care for your gold jewellery at home", author: "Priya Soni", read: 5, category: "Care guides", status: "Published", date: "2 Nov 2026", views: 1206, kind: "neck" as JewelKind, tone: "a" as JewelTone },
  { id: "b2", title: "The 2026 bridal jewellery trends we love", author: "Meera Soni", read: 7, category: "Bridal", status: "Scheduled", date: "18 Nov 2026", views: 0, kind: "bang" as JewelKind, tone: "f" as JewelTone },
  { id: "b3", title: "Pearls 101: natural, cultured or freshwater?", author: "Arjun Soni", read: 6, category: "Guides", status: "Draft", date: "Edited today", views: 0, kind: "ear" as JewelKind, tone: "d" as JewelTone },
  { id: "b4", title: "Inside our Jaipur atelier: a day with our karigars", author: "Priya Soni", read: 4, category: "Our story", status: "Published", date: "21 Oct 2026", views: 842, kind: "ring" as JewelKind, tone: "e" as JewelTone },
  { id: "b5", title: "What does BIS hallmarking actually mean?", author: "Arjun Soni", read: 5, category: "Guides", status: "Published", date: "9 Oct 2026", views: 1034, kind: "neck" as JewelKind, tone: "b" as JewelTone },
];

export const enquiries = [
  { id: "e1", name: "Ananya Rao", initials: "AR", color: "#B76E79", email: "ananya.rao@gmail.com", phone: "+91 99870 23411", when: "1h", status: "New", source: "Contact page", message: "Hi! Do you make custom bridal sets? My wedding is in February and I’m looking for a kundan necklace with matching earrings and a maang tikka. My budget is around ₹3–4 lakh. Could I see some designs?" },
  { id: "e2", name: "Vikram Kapoor", initials: "VK", color: "#2563EB", email: "vikram.k@outlook.com", phone: "+91 98110 44120", when: "3h", status: "New", source: "Product page", message: "Is the Aria Solitaire available in size 18?" },
  { id: "e3", name: "Sneha Mehta", initials: "SM", color: "#16A34A", email: "sneha.m@gmail.com", phone: "+91 90010 22311", when: "5h", status: "New", source: "Contact page", message: "Can I book a consultation at your Jaipur store?" },
  { id: "e4", name: "Rohan Joshi", initials: "RJ", color: "#D97706", email: "rohan.j@gmail.com", phone: "+971 50 112 3344", when: "Yesterday", status: "New", source: "Contact page", message: "Do you ship to Dubai? Looking at the temple necklace." },
  { id: "e5", name: "Kavya Nair", initials: "KN", color: "#7C3AED", email: "kavya.n@gmail.com", phone: "+91 94470 11223", when: "2 days", status: "Replied", source: "Contact page", message: "Thank you! The earrings arrived beautifully packed." },
  { id: "e6", name: "Aditya Das", initials: "AD", color: "#6E6A85", email: "aditya.das@gmail.com", phone: "+91 98300 55667", when: "3 days", status: "Replied", source: "Contact page", message: "What is your exchange policy for old gold?" },
];

export const categories = [
  { key: "jewellery", name: "Jewellery", icon: "crown", count: 14, desc: "Online store" },
  { key: "fashion", name: "Fashion", icon: "tag", count: 22, desc: "Clothing & accessories" },
  { key: "restaurant", name: "Restaurant", icon: "heart", count: 16, desc: "Menu & bookings" },
  { key: "grocery", name: "Grocery", icon: "bag", count: 9, desc: "Local delivery" },
  { key: "business", name: "Business", icon: "store", count: 18, desc: "Services & consulting" },
  { key: "portfolio", name: "Portfolio", icon: "image", count: 12, desc: "Showcase your work" },
  { key: "realestate", name: "Real Estate", icon: "home", count: 8, desc: "Listings & agents" },
  { key: "education", name: "Education", icon: "book", count: 10, desc: "Courses & schools" },
  { key: "agency", name: "Agency", icon: "zap", count: 11, desc: "Creative & marketing" },
  { key: "ecommerce", name: "Ecommerce", icon: "card", count: 24, desc: "Any online shop" },
] as const;

export const templates = [
  { id: "maison", name: "Maison", meta: "Jewellery · 10 pages · Online store", plan: "Free", tone: "a" as JewelTone, dark: false, best: true },
  { id: "noir", name: "Noir", meta: "Jewellery · 9 pages · Online store", plan: "Premium", tone: "e" as JewelTone, dark: true },
  { id: "lumen", name: "Lumen", meta: "Jewellery · 8 pages · Minimal", plan: "Free", tone: "c" as JewelTone, dark: false },
  { id: "rose", name: "Rosé", meta: "Jewellery · Bridal · 10 pages", plan: "Premium", tone: "d" as JewelTone, dark: false },
  { id: "heritage", name: "Heritage", meta: "Jewellery · Traditional · 10 pages", plan: "Free", tone: "f" as JewelTone, dark: false },
  { id: "orbit", name: "Orbit", meta: "Jewellery · Modern store · 7 pages", plan: "Free", tone: "b" as JewelTone, dark: false },
];

export const media = [
  { id: "m1", name: "aria-solitaire-01.jpg", size: "1.2 MB", kind: "ring" as JewelKind, tone: "a" as JewelTone },
  { id: "m2", name: "pearl-drop-front.jpg", size: "980 KB", kind: "ear" as JewelKind, tone: "d" as JewelTone },
  { id: "m3", name: "twin-kada-pair.jpg", size: "1.6 MB", kind: "bang" as JewelKind, tone: "f" as JewelTone },
  { id: "m4", name: "ruby-teardrop.jpg", size: "1.1 MB", kind: "neck" as JewelKind, tone: "b" as JewelTone },
  { id: "m5", name: "midnight-halo.jpg", size: "2.0 MB", kind: "ring" as JewelKind, tone: "e" as JewelTone },
  { id: "m6", name: "silver-moon-studs.jpg", size: "740 KB", kind: "ear" as JewelKind, tone: "c" as JewelTone },
  { id: "m7", name: "lakshmi-temple.jpg", size: "2.4 MB", kind: "neck" as JewelKind, tone: "a" as JewelTone },
  { id: "m8", name: "rose-gold-band.jpg", size: "890 KB", kind: "ring" as JewelKind, tone: "d" as JewelTone },
  { id: "m9", name: "jhumka-gold.jpg", size: "1.3 MB", kind: "ear" as JewelKind, tone: "f" as JewelTone },
  { id: "m10", name: "bridal-set-02.jpg", size: "1.9 MB", kind: "bang" as JewelKind, tone: "b" as JewelTone },
];
