import React from "react";
import Image from "next/image";
import Link from "next/link";
import { type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/donuts/${product.slug}`} className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-dark-chocolate/5">
      <div className="relative aspect-square overflow-hidden bg-cream">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="text-xl font-bold tracking-tight text-dark-chocolate line-clamp-2">
            {product.name}
          </h3>
          {product.price && (
            <span className="font-semibold text-puri-pink whitespace-nowrap">
              Rp {product.price.toLocaleString("id-ID")}
            </span>
          )}
        </div>
        <p className="text-dark-chocolate/70 text-sm line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>
        <span className="text-sm font-medium text-puri-pink group-hover:translate-x-1 transition-transform inline-block">
          View Detail &rarr;
        </span>
      </div>
    </Link>
  );
}
