import { makeSection as s } from "./registry";
import type { IconName } from "@/components/ui/Icon";
import type { MenuItem, Page, SiteDoc } from "./types";

const page = (id: string, name: string, path: string, icon: IconName, sections: Page["sections"], o: Partial<Page> = {}): Page => ({
  id, name, path, icon, status: "published", showOnSite: true, inMenu: true, inFooter: false, kind: "static",
  seoTitle: `${name} – Ivy & Gold Jewellery, Jaipur`, seoDescription: "Handcrafted, BIS-hallmarked gold and diamond jewellery from Jaipur since 1987.", sections, ...o,
});

const LEGAL_PRIVACY = "1. Who we are\nIvy & Gold Jewellery is a family jewellery business based at 14 Johari Bazaar, Jaipur. This policy explains how we handle your personal information.\n\n2. What we collect\nWhen you place an order or contact us, we collect your name, email, phone number and delivery address. We never store your full card details.\n\n3. How we use it\nWe use your information to deliver orders, answer questions and, only if you agree, send you news about new collections.";
const LEGAL_TERMS = "1. Using our website\nBy using ivyandgold.com you agree to these terms.\n\n2. Orders & payment\nAn order is confirmed only after payment is received and we email you a confirmation.\n\n3. Pricing & gold rates\nPrices include gold value, stone value, making charges and GST. The price is locked when you pay.\n\n4. Shipping & delivery\nAll orders ship fully insured within India in 3–5 working days.";

export const seedDoc = (): SiteDoc => ({
  theme: { palette: "heritage", font: "playfair", button: "square" },
  settings: { cookieNotice: true, languages: "English (main), Hindi", password: false },
  pages: [
    page("home", "Home", "", "home", [
      s("header"), s("hero"), s("features"), s("products"), s("about"), s("testimonials"), s("gallery"),
      { ...s("faq"), hidden: true }, s("newsletter"), s("footer"),
    ]),
    page("about", "About Us", "about-us", "book", [s("header"), s("about", { eyebrow: "OUR STORY · SINCE 1987" }), s("stats"), s("testimonials"), s("footer")]),
    page("shop", "Shop / Collections", "shop", "grid", [s("header"), s("pageHeading", { eyebrow: "HOME / SHOP", title: "Shop all jewellery", text: "48 handcrafted pieces" }), s("shopGrid"), s("footer")]),
    page("gallery", "Gallery", "gallery", "image", [s("header"), s("pageHeading", { eyebrow: "THE HERITAGE EDIT 2026", title: "Gallery", text: "Moments from our atelier, our brides and our newest pieces" }), s("gallery", { title: "" }, "Masonry gallery"), s("footer")], { status: "draft" }),
    page("blog", "Blog", "blog", "pen", [s("header"), s("pageHeading", { eyebrow: "THE IVY & GOLD JOURNAL", title: "Stories, guides & care tips" }), s("blogList"), { ...s("newsletter"), devices: { desktop: true, tablet: false, mobile: false } }, s("footer")]),
    page("faq", "FAQ", "faq", "help", [s("header"), s("pageHeading", { eyebrow: "HELP CENTRE", title: "Frequently asked questions" }), s("faq", { title: "" }), s("footer")]),
    page("contact", "Contact Us", "contact", "mail", [s("header"), s("pageHeading", { eyebrow: "WE’D LOVE TO HEAR FROM YOU", title: "Visit or contact us" }), s("contact"), s("footer")]),
    page("privacy", "Privacy Policy", "privacy-policy", "shield", [s("header"), s("pageHeading", { eyebrow: "HOME / PRIVACY POLICY", title: "Privacy Policy" }, "Page heading"), s("legal", { body: LEGAL_PRIVACY }), s("footer")], { inMenu: false, inFooter: true }),
    page("terms", "Terms & Conditions", "terms", "file", [s("header"), s("pageHeading", { eyebrow: "HOME / TERMS & CONDITIONS", title: "Terms & Conditions" }), s("legal", { body: LEGAL_TERMS }), s("footer")], { inMenu: false, inFooter: true }),
    page("product", "Product Details", "shop/[product]", "bag", [s("header"), s("productInfo"), s("products", { eyebrow: "", title: "You may also like" }, "You may also like"), s("footer")], { kind: "smart", usedBy: "Used by all 48 products", inMenu: false }),
    page("post", "Blog Post", "blog/[post]", "book", [s("header"), s("postHeader"), s("legal", { body: "Gold is one of the most durable metals there is, but everyday lotions, perfume and chlorine can dull its shine over time. The good news? Keeping your pieces beautiful takes just five minutes a month.\n\n1. A gentle soak\nMix a few drops of mild dish soap in warm water and soak your jewellery for 15 minutes." }, "Article text"), s("blogList", {}, "Related articles"), s("footer")], { kind: "smart", usedBy: "Used by all 12 articles", inMenu: false }),
  ],
  menus: {
    style: "centred",
    main: [
      mi("Home", "Page", "Home"),
      { ...mi("Shop", "Page", "Shop / Collections"), children: [mi("Engagement Rings", "Collection", "Engagement Rings"), mi("Bridal Edit", "Collection", "Bridal Edit"), mi("Everyday Earrings", "Collection", "Everyday Earrings")] },
      mi("About", "Page", "About Us"), mi("Journal", "Blog", "Blog"), mi("Contact", "Page", "Contact Us"), mi("Instagram", "Web link", "https://instagram.com/ivyandgold"),
    ],
    footer: [mi("Privacy Policy", "Page", "Privacy Policy"), mi("Terms & Conditions", "Page", "Terms & Conditions"), mi("Shipping", "Page", "FAQ"), mi("Contact", "Page", "Contact Us")],
  },
});

let k = 0;
function mi(label: string, type: MenuItem["type"], target: string): MenuItem {
  return { id: `m${k++}`, label, type, target, newTab: type === "Web link", highlight: false, children: [] };
}
