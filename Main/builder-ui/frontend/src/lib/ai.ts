/**
 * AI suggestions (frontend stub).
 * TODO(api): replace with POST /ai/suggest { field, current, context } that calls Claude on the server.
 * Results are only ever *suggestions* — the UI must offer Apply / Regenerate / Dismiss.
 */
const BANK: Record<string, string[]> = {
  title: [
    "Fine jewellery for every chapter of your story",
    "Handcrafted gold, made to be passed down",
    "Heirloom jewellery, crafted in Jaipur since 1987",
    "Where tradition meets timeless design",
  ],
  text: [
    "Discover BIS-hallmarked gold and certified diamonds, handcrafted by our family of master artisans in Jaipur.",
    "Every piece is sketched, cast and set by hand, so you get jewellery that feels personal and lasts for generations.",
    "From everyday studs to bridal sets, find pieces made with honest pricing, free insured shipping and lifetime exchange.",
  ],
  default: ["Shop our newest pieces", "Made by hand, made to last", "Crafted with love in Jaipur"],
};
let turn = 0;

export async function suggest(field: string, current: string, business: string): Promise<string> {
  await new Promise((r) => setTimeout(r, 700));
  const list = BANK[field] ?? BANK.default;
  let pick = list[turn++ % list.length];
  if (pick === current) pick = list[turn++ % list.length];
  return pick.replace("Jaipur", business.includes("Gold") ? "Jaipur" : "our studio");
}

export async function suggestFaqs(): Promise<{ title: string; text: string }[]> {
  await new Promise((r) => setTimeout(r, 900));
  return [
    { title: "Can I order a custom bridal set?", text: "Yes! Book a free consultation and we’ll design a set around your outfit and budget." },
    { title: "How long does delivery take?", text: "3–5 working days across India, fully insured." },
    { title: "Do you ship internationally?", text: "We ship to the UAE, UK, USA and Singapore." },
  ];
}
