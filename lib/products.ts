export type Category = "Necklaces" | "Earrings" | "Rings" | "Bracelets";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  material: string;
  description: string;
  image: string;
  altImage: string;
  isNew?: boolean;
  featured?: boolean;
};

// Placeholder catalogue: replace these records and image URLs with your real products.
export const products: Product[] = [
  {
    id: "celeste-drop-earrings",
    name: "Celeste Drop Earrings",
    category: "Earrings",
    price: 320,
    material: "18k gold vermeil / freshwater pearl",
    description: "A weightless line of light, finished with two softly irregular freshwater pearls.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1400&q=88",
    isNew: true,
    featured: true,
  },
  {
    id: "orphee-chain-necklace",
    name: "Orphée Chain Necklace",
    category: "Necklaces",
    price: 410,
    material: "Recycled sterling silver / 18k gold",
    description: "Hand-linked sculptural curves designed to catch the light at every turn.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1400&q=88",
    isNew: true,
    featured: true,
  },
  {
    id: "noa-signet-ring",
    name: "Noa Signet Ring",
    category: "Rings",
    price: 285,
    material: "Recycled 925 silver",
    description: "A quietly bold signet, polished by hand and softened at every edge.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1400&q=88",
    isNew: true,
  },
  {
    id: "lina-pearl-necklace",
    name: "Lina Pearl Necklace",
    category: "Necklaces",
    price: 460,
    material: "Freshwater pearl / recycled gold",
    description: "Organic pearls arranged in a delicate, asymmetrical rhythm.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1400&q=88",
    featured: true,
  },
  {
    id: "aria-sculpted-hoops",
    name: "Aria Sculpted Hoops",
    category: "Earrings",
    price: 245,
    material: "18k gold vermeil",
    description: "Tactile, rounded hoops with a subtle irregularity that makes each pair unique.",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1400&q=88",
  },
  {
    id: "mara-cuff",
    name: "Mara Cuff",
    category: "Bracelets",
    price: 365,
    material: "Recycled brass / 18k gold",
    description: "A fluid golden gesture shaped around the wrist with a soft, open profile.",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1400&q=88",
    featured: true,
  },
  {
    id: "elle-chain-ring",
    name: "Elle Chain Ring",
    category: "Rings",
    price: 195,
    material: "925 silver / gold vermeil",
    description: "A fine articulated band made to move naturally with the hand.",
    image: "https://images.unsplash.com/photo-1603561596112-db1d7d140b8c?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1588444650733-d25e67976f20?auto=format&fit=crop&w=1400&q=88",
  },
  {
    id: "solene-pendant",
    name: "Solène Pendant",
    category: "Necklaces",
    price: 390,
    material: "18k gold vermeil / moonstone",
    description: "A luminous moonstone suspended from a whisper-fine adjustable chain.",
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=1400&q=88",
    isNew: true,
  },
  {
    id: "iris-stud-pair",
    name: "Iris Stud Pair",
    category: "Earrings",
    price: 180,
    material: "Recycled 925 silver",
    description: "Two miniature forms inspired by petals, polished to a mirror sheen.",
    image: "https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1535556116002-6281ff3e9f36?auto=format&fit=crop&w=1400&q=88",
  },
  {
    id: "lumiere-tennis-bracelet",
    name: "Lumière Bracelet",
    category: "Bracelets",
    price: 520,
    material: "Lab-grown stones / recycled silver",
    description: "An uninterrupted ribbon of precise light, designed for everyday ceremony.",
    image: "https://images.unsplash.com/photo-1627293509201-cd0c780043e6?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1400&q=88",
    isNew: true,
  },
  {
    id: "cassia-stacking-ring",
    name: "Cassia Stacking Ring",
    category: "Rings",
    price: 220,
    material: "18k gold vermeil",
    description: "A slender, hand-textured band that is beautiful alone or in a personal stack.",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=88",
  },
  {
    id: "amie-link-bracelet",
    name: "Amie Link Bracelet",
    category: "Bracelets",
    price: 340,
    material: "Recycled sterling silver",
    description: "Generous oval links, individually formed and joined by hand in our studio.",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1400&q=88",
    altImage: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1400&q=88",
  },
];

export const categoryPaths: Record<Category, string> = {
  Necklaces: "/necklaces",
  Earrings: "/earrings",
  Rings: "/rings",
  Bracelets: "/bracelets",
};

export const formatPrice = (price: number) => `€${price.toLocaleString("en-IE")}`;
