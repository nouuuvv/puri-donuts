import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RelatedProducts } from "@/components/donuts/RelatedProducts";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

// Generate static params for all known products
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

// Generate metadata for each product
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} — Puri Donuts`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  
  if (!product) {
    notFound();
  }

  // Pre-fill WhatsApp message
  const whatsappMessage = encodeURIComponent(`Hello Puri Donuts, I would like to order ${product.name}.`);
  const whatsappUrl = `https://wa.me/placeholder?text=${whatsappMessage}`;

  return (
    <>
      <Navbar />
      <main className="flex-grow bg-white">
        <article className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Back Button */}
            <div className="mb-8">
              <Link href="/donuts" className="text-dark-chocolate/60 hover:text-puri-pink transition-colors font-medium">
                &larr; Back to Donuts
              </Link>
            </div>

            <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
              
              {/* Product Image */}
              <div className="w-full md:w-1/2">
                <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden shadow-xl bg-cream">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="w-full md:w-1/2 flex flex-col pt-4 md:pt-8">
                <span className="text-sm font-semibold tracking-wider text-puri-pink uppercase mb-3">
                  {product.category}
                </span>
                
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-dark-chocolate mb-4">
                  {product.name}
                </h1>
                
                {product.price && (
                  <p className="text-2xl font-medium text-dark-chocolate/90 mb-6">
                    Rp {product.price.toLocaleString("id-ID")}
                  </p>
                )}
                
                <div className="prose prose-lg text-dark-chocolate/80 mb-10">
                  <h3 className="text-xl font-bold text-dark-chocolate mb-2">About This Donut</h3>
                  <p>{product.description}</p>
                </div>
                
                <div className="mt-auto">
                  <Button asChild size="lg" variant="primary" className="w-full sm:w-auto">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      Order via WhatsApp
                    </a>
                  </Button>
                </div>
              </div>

            </div>
          </div>
        </article>

        {/* Related Products */}
        <RelatedProducts currentProduct={product} />

      </main>
      <Footer />
    </>
  );
}
