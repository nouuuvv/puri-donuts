import React from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { ProductCard } from "../donuts/ProductCard";

export function OurClassics() {
  const featuredProducts = products.filter(p => p.featured);

  // For a seamless marquee, we duplicate the list so the animation can loop
  const marqueeItems = [...featuredProducts, ...featuredProducts];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-dark-chocolate mb-4">
              Our Classics
            </h2>
            <p className="text-lg text-dark-chocolate/80 max-w-xl">
              Discover the favorite flavors that have been with us since day one.
            </p>
          </div>
          <Link 
            href="/donuts" 
            className="text-puri-pink font-semibold hover:text-dark-chocolate transition-colors whitespace-nowrap"
          >
            View All Donuts &rarr;
          </Link>
        </div>
      </div>

      <div className="relative w-full">
        {/* Marquee track */}
        <div className="flex animate-marquee gap-6 px-4">
          {marqueeItems.map((product, idx) => (
            <div 
              key={`${product.id}-${idx}`} 
              className={`flex-none w-[280px] sm:w-[320px] md:w-[360px] ${idx >= featuredProducts.length ? 'marquee-duplicate' : ''}`}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
