"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Handle scroll state for navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle IntersectionObserver for active section tracking
  useEffect(() => {
    // If not on homepage, don't track scroll spy (rely on pathname)
    if (pathname !== "/") {
      if (pathname.startsWith("/donuts")) {
        setActiveSection("donuts");
      }
      return;
    }

    const sections = document.querySelectorAll("section[id]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-20% 0px -60% 0px", // Trigger when section is in upper middle of viewport
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    // Also check if we are at the very top to force 'home'
    const handleScrollSpy = () => {
      if (window.scrollY < 50) {
        setActiveSection("home");
      }
    };
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    handleScrollSpy();

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      window.removeEventListener("scroll", handleScrollSpy);
    };
  }, [pathname]);

  // Navigation Links configuration
  const navLinks = [
    { name: "Home", href: "/", id: "home" },
    { name: "About", href: "/#about", id: "about" },
    { name: "Donuts", href: "/donuts", id: "donuts" },
    { name: "Story", href: "/#story", id: "story" },
  ];

  return (
    <nav 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? "bg-cream/95 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.02)] border-b border-dark-chocolate/5 py-3" 
          : "bg-cream/90 backdrop-blur-sm border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" onClick={closeMenu} className="text-2xl font-bold tracking-tighter text-dark-chocolate hover:text-puri-pink transition-colors">
              Puri Donuts
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link 
                  key={link.id}
                  href={link.href} 
                  className={`relative font-medium transition-colors duration-300 ${
                    isActive ? "text-puri-pink" : "text-dark-chocolate/80 hover:text-puri-pink"
                  }`}
                >
                  {link.name}
                  {/* Subtle active indicator dot */}
                  <span 
                    className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-puri-pink rounded-full transition-all duration-300 ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    }`} 
                  />
                </Link>
              );
            })}
            <Button 
              asChild 
              variant="primary" 
              className="ml-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-md active:scale-95"
            >
              <a href="https://wa.me/placeholder" target="_blank" rel="noopener noreferrer">
                Order via WhatsApp
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="text-dark-chocolate focus:outline-none p-2 rounded-md hover:bg-dark-chocolate/5 transition-colors"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute w-full left-0 bg-cream/95 backdrop-blur-xl border-b border-dark-chocolate/10 shadow-lg transition-all duration-300 origin-top overflow-hidden ${
          isOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                onClick={closeMenu}
                className={`block px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                  isActive 
                    ? "bg-puri-pink/10 text-puri-pink" 
                    : "text-dark-chocolate hover:bg-dark-chocolate/5 hover:text-puri-pink"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="px-1 pt-4 mt-2 border-t border-dark-chocolate/5">
            <Button 
              asChild 
              variant="primary" 
              className="w-full justify-center transition-all duration-300 hover:scale-[1.02] hover:shadow-md active:scale-95"
            >
              <a href="https://wa.me/placeholder" target="_blank" rel="noopener noreferrer">
                Order via WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
