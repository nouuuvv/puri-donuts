import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/donuts/ProductGrid";
import { products } from "@/data/products";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Puri Donuts — Semua Donat",
  description: "Explore the donuts and flavors made by Puri Donuts.",
};

export default function DonutsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow bg-white">
        <section className="pt-24 pb-12 bg-cream text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-dark-chocolate mb-4">
              All Our Donuts
            </h1>
            <p className="text-lg md:text-xl text-dark-chocolate/80">
              Explore the donuts and flavors made by Puri Donuts.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductGrid initialProducts={products} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
