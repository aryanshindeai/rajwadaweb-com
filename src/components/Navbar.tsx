"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "./ui/Magnetic";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onBookClick: () => void;
}

export default function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Rooms", href: "#rooms" },
    { name: "Banquet", href: "#banquet" },
    { name: "Dining", href: "#dining" },
    { name: "Facilities", href: "#facilities" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Location", href: "#location" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-primary/85 backdrop-blur-xl border-b border-accent/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="font-display text-xl md:text-2xl font-light tracking-[0.2em] text-text-white uppercase flex items-center gap-1 group"
        >
          RAJWADA
          <span className="text-accent group-hover:text-highlight transition-colors duration-300 font-normal">
            PALACE
          </span>
        </a>

        {/* Navigation - Desktop */}
        <nav className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <Magnetic key={link.name}>
              <a
                href={link.href}
                className="text-[10px] font-semibold tracking-[0.2em] uppercase text-grey hover:text-text-white transition-colors duration-300 relative py-1 group px-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-1 right-1 h-[1px] bg-accent scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left transition-transform duration-300" />
              </a>
            </Magnetic>
          ))}
        </nav>

        {/* Buttons / CTAs - Desktop */}
        <div className="hidden lg:flex items-center gap-4">
          <Magnetic>
            <button
              onClick={onBookClick}
              className="bg-accent hover:bg-highlight text-primary text-xs font-bold uppercase tracking-[0.2em] py-3 px-6 rounded-full flex items-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(197,168,92,0.15)] hover:shadow-[0_0_25px_rgba(197,168,92,0.35)] hover:scale-105 cursor-pointer"
            >
              Book Now <ArrowUpRight className="w-4 h-4" />
            </button>
          </Magnetic>
        </div>

        {/* Menu Toggle - Mobile */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden text-text-white hover:text-accent transition-colors duration-300 focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Drawer Menu - Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden fixed inset-0 top-[73px] bg-primary/95 backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-6 px-6 border-t border-accent/10"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-display font-light tracking-[0.15em] text-grey hover:text-text-white uppercase transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col items-center gap-4 w-full mt-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="bg-accent hover:bg-highlight text-primary text-center text-xs font-bold uppercase tracking-widest py-3.5 w-[240px] rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(197,168,92,0.2)] transition-all duration-300 cursor-pointer"
              >
                Book Now <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
