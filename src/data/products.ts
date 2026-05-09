// src/data/products.ts

export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  rating: number;
  image: string;
  category: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Oud Royal",
    price: 25000,
    description: "Parfum oriental intense avec notes de bois d’oud.",
    rating: 5,
    category: "Luxury",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 2,
    name: "Rose Velvet ",
    price: 18000,
    description: "Fragrance florale douce et élégante grande marque.",
    rating: 4,
    category: "Floral",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 3,
    name: "Golden Musk",
    price: 2000,
    description: "Musc raffiné avec une touche chaleureuse.",
    rating: 5,
    category: "Musk",
    image:
      "https://i.pinimg.com/1200x/12/38/39/12383905e9f8839d211b5e7a81db3afc.jpg",
  },

  {
    id: 4,
    name: "Night Secret",
    price: 30000,
    description: "Parfum mystérieux parfait pour les soirées.",
    rating: 5,
    category: "Premium",
    image:
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 5,
    name: "Amber Touch",
    price: 27000,
    description: "Notes ambrées élégantes et longue tenue.",
    rating: 4,
    category: "Amber",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 6,
    name: "White Jasmine",
    price: 16000,
    description: "Parfum frais aux fleurs de jasmin bon choix pendant ete.",
    rating: 4,
    category: "Fresh",
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 7,
    name: "Musuf",
    price: 10000,
    description: "Collection exclusive avec senteur luxueuse.",
    rating: 5,
    category: "Exclusive",
    image:
      "https://i.pinimg.com/736x/2b/e2/1a/2be21a45e95031e9653520f7785f7777.jpg",
  },

  {
    id: 8,
    name: "Soft Vanilla",
    price: 4000,
    description: "Vanille douce avec une touche gourmande.",
    rating: 3,
    category: "Sweet",
    image:
      "https://i.pinimg.com/1200x/f3/40/dc/f340dc9d81901b12618ed497fcc371b6.jpg",
  },
  {
    id: 9,
    name: "OUD",
    price: 14000,
    description: "Vanille douce avec une touche gourmande.",
    rating: 3,
    category: "Sweet",
    image:
      "https://i.pinimg.com/736x/1f/32/db/1f32db7ff9491858584f85e24b1dd7c7.jpg",
  },
];