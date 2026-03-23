export type ProductCategory = "Electronics" | "Accessories" | "Bags";

export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  image: string;
  category: ProductCategory;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Aurora Watch",
    description: "Slim stainless case, sapphire glass, 5 ATM water resistance.",
    longDescription:
      "Aurora pairs a brushed steel case with a sunray dial and quick-release leather strap. Japanese quartz movement, luminous hands, and a 40mm profile that sits comfortably on most wrists.",
    price: 189,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    category: "Accessories",
  },
  {
    id: "2",
    name: "Pulse Headphones",
    description: "Active noise cancellation, 30h battery, plush ear cushions.",
    longDescription:
      "Pulse delivers rich sound with hybrid ANC and transparency mode. USB-C fast charge, fold-flat design, and dual-device pairing for work-from-home days.",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    category: "Electronics",
  },
  {
    id: "3",
    name: "Trail Backpack",
    description: "20L recycled nylon, laptop sleeve, weather-resistant zippers.",
    longDescription:
      "Trail is built for commutes and weekend hikes. Padded 15\" laptop pocket, external bottle holders, and breathable back panel. YKK zippers and reinforced stitching throughout.",
    price: 98,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    category: "Bags",
  },
  {
    id: "4",
    name: "Studio Mug Set",
    description: "Set of four stoneware mugs, matte glaze, microwave safe.",
    longDescription:
      "Hand-finished glaze in four earth tones. Stackable, dishwasher-safe, and sized for 12 oz pours. A simple upgrade for your morning ritual.",
    price: 44,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
    category: "Accessories",
  },
  {
    id: "5",
    name: "Arc Desk Lamp",
    description: "Warm LED, touch dimmer, adjustable arm, weighted base.",
    longDescription:
      "Arc casts an even, flicker-free light for reading and video calls. Full-metal hinge, 2700K–4000K stepped warmth, and a small footprint for tight desks.",
    price: 72,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    category: "Electronics",
  },
  {
    id: "6",
    name: "Field Notebook Trio",
    description: "Dot grid, 80gsm paper, lay-flat binding — pack of three.",
    longDescription:
      "Three A5 notebooks with durable kraft covers. Thread-sewn binding opens flat; paper handles fountain pens and markers without feathering.",
    price: 28,
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80",
    category: "Accessories",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
