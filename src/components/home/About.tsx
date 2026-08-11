import React from "react";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
          
          <div className="flex-1 w-full flex flex-col space-y-6 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-dark-chocolate">
              From Our Home to Your Table.
            </h2>
            <div className="text-dark-chocolate/80 space-y-4 text-lg">
              <p>
                Established in 2021 in Banyuwangi, Puri Donuts began as a simple love for home baking.
              </p>
              <p>
                Every batch is personally prepared by our founder, ensuring that the warmth and quality of a home kitchen are delivered in every bite. Our growth has been fueled by the generous recommendations of our loyal customers.
              </p>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md mx-auto md:max-w-none">
            <div className="relative w-full pb-[125%] md:pb-[133%] rounded-2xl overflow-hidden shadow-xl transform rotate-2 hover:rotate-0 transition-transform duration-500 bg-cream">
              <Image
                src="/images/about.png"
                alt="Puri Donuts preparation"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
