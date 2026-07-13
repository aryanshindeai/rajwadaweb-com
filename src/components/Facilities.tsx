"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Hotel, Snowflake, Car, Heart, Wifi, Utensils, 
  ConciergeBell, CalendarRange, Clock, Compass, Sparkles, Shirt
} from "lucide-react";

export default function Facilities() {
  const facilitiesList = [
    { icon: Hotel, title: "Luxury Rooms & Suites", desc: "Plush royal furnishings, fine linens, and master layouts." },
    { icon: Snowflake, title: "Air Conditioning", desc: "Fully air-conditioned environments for absolute comfort." },
    { icon: Car, title: "Secure Parking", desc: "Ample, well-lit vehicle parking zones on property." },
    { icon: Heart, title: "Family Friendly", desc: "Welcoming spaces and amenities tailored for family stays." },
    { icon: Wifi, title: "High-Speed WiFi", desc: "Complimentary internet connection in all rooms and halls." },
    { icon: Utensils, title: "Multi-Cuisine Dining", desc: "Traditional regional Indian and global dishes at Rajwada Treat." },
    { icon: ConciergeBell, title: "24/7 Room Service", desc: "Fresh, hot meals and beverages delivered to your door." },
    { icon: CalendarRange, title: "Grand Banquet Hall", desc: "Seating up to 500 guests for weddings and gatherings." },
    { icon: Clock, title: "24x7 Active Reception", desc: "Round-the-clock check-in and active guest support." },
    { icon: Compass, title: "Tadoba Travel Desk", desc: "Local safari booking guidance and transport coordination." },
    { icon: Sparkles, title: "Daily Housekeeping", desc: "Rigorous cleaning standards to maintain pristine rooms." },
    { icon: Shirt, title: "Laundry Services", desc: "Professional clothing care and pressing on request." }
  ];

  return (
    <section id="facilities" className="relative py-24 md:py-32 bg-[#080808] border-t border-accent/10 overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-accent/1 blur-[110px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Palace Amenities
          </span>
          <h2 className="font-display font-light text-4xl sm:text-5xl text-text-white mt-4">
            Curated For <span className="font-normal italic gold-gradient">Excellence</span>
          </h2>
          <p className="text-grey text-sm max-w-xl mx-auto mt-4 font-light">
            Every feature at Hotel Rajwada Palace is tailored to make your business trip, wedding event, or Tadoba wildlife safari stay seamless and premium.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilitiesList.map((fac, idx) => {
            const IconComp = fac.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: "easeOut" }}
                className="glass-panel p-6 rounded-2xl flex flex-col items-start text-left hover:border-accent/30 transition-all duration-300 hover:scale-[1.02] group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/5 border border-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent group-hover:border-accent transition-colors duration-500">
                  <IconComp className="w-5 h-5 text-accent group-hover:text-primary transition-colors duration-500" />
                </div>
                <h3 className="font-display text-lg font-normal text-text-white mb-2 group-hover:text-accent transition-colors duration-300">
                  {fac.title}
                </h3>
                <p className="text-grey text-xs sm:text-sm leading-relaxed font-light">
                  {fac.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
