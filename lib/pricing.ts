export type PricingItem = { name: string; price: string };
export type PricingCategory = { title: string; note?: string; items: PricingItem[] };

export const pricingCategories: PricingCategory[] = [
  {
    title: "Dubinsko pranje auta",
    items: [
      { name: "Malo auto", price: "120€" },
      { name: "Srednje auto", price: "135€" },
      { name: "Veliko auto", price: "150€" },
    ],
  },
  {
    title: "Dubinsko pranje namještaja",
    items: [
      { name: "Fotelja", price: "25€" },
      { name: "Dvosjed", price: "35€" },
      { name: "Trosjed", price: "45€" },
      { name: "Kutna garnitura", price: "40€-60€" },
      { name: "Madraci", price: "20€-40€" },
      { name: "Stolice", price: "4€-8€" },
      { name: "Tepisi", price: "Na upit" },
    ],
  },
  {
    title: "Najam uređaja",
    items: [
      { name: "Puzzi 10/1", price: "35€" },
      { name: "Paročistač", price: "15€" },
      { name: "Dodatna oprema", price: "Po dogovoru" },
    ],
  },
];

export const pricingNote = "Ekstra prljav auto i namještaj se dodatno naplaćuju.";
