import React from "react";
import Image from "next/image";

export function VideoProfile() {
  return (
    <section id="story" className="py-24 bg-warm-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-dark-chocolate mb-4">
            Made at Home, Made with Heart.
          </h2>
          <p className="text-lg text-dark-chocolate/80 max-w-2xl mx-auto">
            Get to know the story behind Puri Donuts and see how our donuts are prepared from our home kitchen.
          </p>
        </div>

        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl group cursor-pointer bg-dark-chocolate">
          <Image
            src="/images/about.png"
            alt="Puri Donuts kitchen story"
            fill
            className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
          
          <div className="absolute inset-0 bg-dark-chocolate/20 group-hover:bg-dark-chocolate/10 transition-colors" />
          
          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
              <svg 
                className="w-10 h-10 md:w-12 md:h-12 text-puri-pink ml-2" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M5 3l14 9-14 9V3z" />
              </svg>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
