import React from "react";
import { type Product, products } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function RelatedProducts({ currentProduct }: { currentProduct: Product }) {
  // Find products in the same category or just some featured ones
  let related = products.filter(
    (p) => p.category === currentProduct.category && p.id !== currentProduct.id
  );
  
  if (related.length < 3) {
    const others = products.filter((p) => p.id !== currentProduct.id && p.category !== currentProduct.category);
    related = [...related, ...others];
  }

  const displayProducts = related.slice(0, 3);

  if (displayProducts.length === 0) return null;

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-dark-chocolate mb-10 text-center md:text-left">
          You Might Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
