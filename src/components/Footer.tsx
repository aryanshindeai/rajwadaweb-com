"use client";

import React, { useState } from "react";
import { ArrowUpRight, Sparkles, Check } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "./ui/BrandIcons";
import Magnetic from "./ui/Magnetic";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#080808] border-t border-accent/10 pt-20 pb-10 relative overflow-hidden">
      {/* Footer background glow overlay */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-accent/2 blur-[100px] -bottom-48 -right-48 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-left">
          
          {/* Brand Panel */}
          <div className="flex flex-col gap-6">
            <a href="#" className="font-display text-2xl font-light tracking-[0.2em] text-text-white uppercase">
              RAJWADA<span className="text-accent font-normal">PALACE</span>
            </a>
            <p className="text-grey text-sm leading-relaxed max-w-xs font-light">
              Experience royal comfort in Chandrapur. Serving premium suites, wedding banquets, and fine dining near Tadoba Reserve.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-accent/10 flex items-center justify-center text-grey hover:text-text-white hover:border-accent transition-all duration-300"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-accent/10 flex items-center justify-center text-grey hover:text-text-white hover:border-accent transition-all duration-300"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display text-xs font-bold tracking-[0.2em] text-text-white uppercase">
              The Palace
            </h4>
            <ul className="flex flex-col gap-3 text-grey text-sm font-light">
              <li>
                <a href="#about" className="hover:text-text-white transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="#rooms" className="hover:text-text-white transition-colors duration-300">
                  Luxury Rooms
                </a>
              </li>
              <li>
                <a href="#banquet" className="hover:text-text-white transition-colors duration-300">
                  Banquet Hall
                </a>
              </li>
              <li>
                <a href="#dining" className="hover:text-text-white transition-colors duration-300">
                  Fine Dining
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours Info */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display text-xs font-bold tracking-[0.2em] text-text-white uppercase">
              Reservations
            </h4>
            <div className="text-grey text-sm flex flex-col gap-4 font-light">
              <div>
                <p className="font-semibold text-text-white">Check-in / Check-out</p>
                <p className="mt-1 text-grey">12:00 PM standard times</p>
              </div>
              <div>
                <p className="font-semibold text-text-white">Front Desk Hours</p>
                <p className="mt-1 text-accent font-medium">24x7 Concierge Support</p>
              </div>
            </div>
          </div>

          {/* Newsletter Panel */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display text-xs font-bold tracking-[0.2em] text-text-white uppercase">
              Club Newsletter
            </h4>
            <p className="text-grey text-sm leading-relaxed font-light">
              Subscribe to stay in the loop for holiday packages, wedding expo bookings, and Tadoba tour discounts.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-accent text-xs">
                <Check className="w-4 h-4 text-accent" /> Subscribed successfully!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 border-b border-accent/25 pb-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="bg-transparent text-text-white placeholder-grey text-sm focus:outline-none w-full py-1"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="text-accent hover:text-highlight transition-colors duration-300 cursor-pointer"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="border-t border-accent/15 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-grey text-xs">
          <p>© {currentYear} Hotel Rajwada Palace. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-text-white transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-text-white transition-colors duration-300">
              Terms of Service
            </a>
          </div>
          <p className="flex items-center gap-1.5 text-accent font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" /> Experience Royalty
          </p>
        </div>
      </div>
    </footer>
  );
}
