import React from "react";
import Image from "next/image";

export function Moments() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:flex md:justify-between md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-dark-chocolate mb-4">
              Moments
            </h2>
            <p className="text-lg text-dark-chocolate/80">
              A glimpse into our kitchen, our process, and the joy of sharing a box of Puri Donuts.
            </p>
          </div>
          <div className="hidden md:block">
            <a href="https://instagram.com/placeholder" target="_blank" rel="noopener noreferrer" className="text-puri-pink font-medium hover:text-dark-chocolate transition-colors">
              Follow our journey &rarr;
            </a>
          </div>
        </div>

        {/* Editorial Collage Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 lg:gap-8 auto-rows-[250px] md:auto-rows-[300px]">
          
          {/* Main large image */}
          <div className="relative rounded-2xl overflow-hidden shadow-md md:col-span-7 row-span-1 md:row-span-2">
            <Image
              src="/images/hero.png"
              alt="Puri Donuts moment"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </div>

          {/* Top right image */}
          <div className="relative rounded-2xl overflow-hidden shadow-md md:col-span-5 row-span-1">
            <Image
              src="/images/collection.png"
              alt="Assorted Puri Donuts"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>

          {/* Bottom middle image */}
          <div className="relative rounded-2xl overflow-hidden shadow-md md:col-span-3 row-span-1">
            <Image
              src="/images/about.png"
              alt="Puri Donuts preparation"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>

          {/* Bottom right image */}
          <div className="relative rounded-2xl overflow-hidden shadow-md md:col-span-2 row-span-1 bg-white">
            <Image
              src="/images/packaging.png"
              alt="Puri Donuts packaging"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 20vw"
            />
          </div>

        </div>
        
        <div className="mt-8 md:hidden">
          <a href="https://instagram.com/placeholder" target="_blank" rel="noopener noreferrer" className="text-puri-pink font-medium hover:text-dark-chocolate transition-colors block text-center">
            Follow our journey &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
