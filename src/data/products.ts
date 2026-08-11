export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  image: string;
  price?: number;
  featured: boolean;
}

export const categories = [
  "All",
  "Chocolate",
  "Matcha",
  "Cheese",
  "Fruit",
  "Other"
];

export const products: Product[] = [
  {
    id: "1",
    slug: "classic-sugar",
    name: "Classic Sugar",
    description: "Our signature potato donut dusted with fine sugar. Simple, fluffy, and perfect with a cup of coffee.",
    category: "Other",
    image: "/images/collection.png",
    price: 8000,
    featured: true,
  },
  {
    id: "2",
    slug: "chocolate-glaze",
    name: "Chocolate Glaze",
    description: "Rich dark chocolate glaze over our soft potato donut, a classic favorite for all ages.",
    category: "Chocolate",
    image: "/images/collection.png",
    price: 10000,
    featured: true,
  },
  {
    id: "3",
    slug: "matcha-crumble",
    name: "Matcha Crumble",
    description: "Premium green tea matcha glaze topped with buttery cookie crumbles.",
    category: "Matcha",
    image: "/images/collection.png",
    price: 12000,
    featured: true,
  },
  {
    id: "4",
    slug: "cheese-delight",
    name: "Cheese Delight",
    description: "Generous grated cheddar cheese over a sweet cream base. The perfect sweet and savory combination.",
    category: "Cheese",
    image: "/images/collection.png",
    price: 10000,
    featured: true,
  },
  {
    id: "5",
    slug: "strawberry-cream",
    name: "Strawberry Cream",
    description: "Fresh strawberry glaze made from real fruit reduction, topped with a dash of powdered sugar.",
    category: "Fruit",
    image: "/images/collection.png",
    price: 12000,
    featured: false,
  },
  {
    id: "6",
    slug: "artisan-cream",
    name: "Artisan Cream Glaze",
    description: "Our signature vanilla bean cream glaze, elegant and subtle.",
    category: "Other",
    image: "/images/collection.png",
    price: 10000,
    featured: false,
  }
];
