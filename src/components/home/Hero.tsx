import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream min-h-[calc(100svh-5rem)] flex items-center"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div className="flex flex-col space-y-6 text-center md:text-left z-10">
            <span className="text-sm font-semibold tracking-wider text-puri-pink uppercase">
              Donat Kentang &bull; Since 2021
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-dark-chocolate leading-tight">
              Made Fresh,<br />Made with Heart.
            </h1>
            <p className="text-lg text-dark-chocolate/80 max-w-lg mx-auto md:mx-0">
              Donat kentang rumahan yang dibuat dengan penuh perhatian untuk setiap pesanan dan momen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <Button asChild size="lg" variant="primary">
                <a href="https://wa.me/placeholder" target="_blank" rel="noopener noreferrer">
                  Order via WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/donuts">
                  Explore Our Donuts
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/images/hero.png"
              alt="Puri Donuts Hero"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
