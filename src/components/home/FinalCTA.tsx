import React from "react";
import Image from "next/image";
import { Button } from "../ui/button";

export function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-dark-chocolate mb-6">
          Something Sweet on Your Mind?
        </h2>
        <p className="text-lg md:text-xl text-dark-chocolate/80 max-w-2xl mx-auto mb-10">
          Tell us what you're looking for and we'll help you prepare it. Perfect for your special moments or just a sweet treat for yourself.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" variant="primary">
            <a href="https://wa.me/placeholder" target="_blank" rel="noopener noreferrer">
              Order via WhatsApp
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-white/50 backdrop-blur-sm">
            <a href="https://instagram.com/placeholder" target="_blank" rel="noopener noreferrer">
              Follow us on Instagram
            </a>
          </Button>
        </div>

      </div>

      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-soft-pink/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-warm-yellow/10 rounded-full blur-3xl -ml-40 -mb-40"></div>
    </section>
  );
}
