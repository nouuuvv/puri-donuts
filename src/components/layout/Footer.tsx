import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-warm-cream border-t border-dark-chocolate/10 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-6 md:space-y-0">
          
          <div className="flex flex-col space-y-2">
            <h3 className="text-xl font-bold tracking-tighter text-dark-chocolate">
              Puri Donuts
            </h3>
            <p className="text-dark-chocolate/70 text-sm">
              Donat Kentang &bull; Homemade Since 2021
            </p>
            <p className="text-dark-chocolate/70 text-sm">
              Banyuwangi, Indonesia
            </p>
          </div>

          <div className="flex flex-col md:items-end space-y-2">
            <div className="flex space-x-6">
              <a 
                href="https://instagram.com/placeholder" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-dark-chocolate/80 hover:text-puri-pink transition-colors font-medium text-sm"
              >
                Instagram
              </a>
              <a 
                href="https://wa.me/placeholder" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-dark-chocolate/80 hover:text-puri-pink transition-colors font-medium text-sm"
              >
                WhatsApp
              </a>
            </div>
            <p className="text-dark-chocolate/50 text-xs pt-2">
              Copyright &copy; {new Date().getFullYear()} Puri Donuts
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
