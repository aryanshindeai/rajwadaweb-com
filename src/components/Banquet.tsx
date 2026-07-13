"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, CalendarRange, Users, ShieldCheck, ChevronRight } from "lucide-react";
import Magnetic from "./ui/Magnetic";

interface BanquetProps {
  onInquireClick: (prefillType?: string) => void;
}

const eventCategories = [
  {
    id: "weddings",
    name: "Royal Weddings",
    title: "Crafting Your Perfect Fairy-tale",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800",
    capacity: "Up to 500 Guests",
    description: "Bring your dream wedding to life in our grand banquet hall. With spectacular traditional decor options, customized warm royal lighting configurations, a dedicated wedding management team, and premium multi-cuisine catering, we turn your wedding ceremony into an unforgettable legacy.",
    highlights: ["Traditional & Modern Theme Decor", "Extensive Buffet Catering Packages", "Dedicated Bridal Suite", "State-of-the-art Sound & Stage Lighting"]
  },
  {
    id: "corporate",
    name: "Corporate Summits",
    title: "Conferences & Executive Meetings",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800",
    capacity: "Up to 300 Guests",
    description: "Designed to host executive leadership conferences, seminars, annual general meetings, and corporate training programs. Equipt with high-fidelity projectors, surround sound acoustics, ultra-fast WiFi networks, and customizable corporate catering services.",
    highlights: ["Full AV & Projection Integration", "High-speed Secure WiFi", "Flexible Seating Layouts", "Corporate Lunch & Coffee Packages"]
  },
  {
    id: "celebrations",
    name: "Social Gatherings",
    title: "Receptions, Anniversaries & Parties",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800",
    capacity: "Up to 400 Guests",
    description: "Celebrate milestones, birthdays, family engagements, and grand dinner receptions. Enjoy customized entertainment stages, signature mocktail bars, ambient lighting controls, and premium service staffs to cater to your every request.",
    highlights: ["Custom Stage & Dance Floor", "Signature Mocktail Station", "Photography & DJ Arrangements", "Custom Dessert Bars"]
  }
];

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.25, ease: "easeOut" }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

const imageVariants: any = {
  hidden: { opacity: 0, scale: 1.05 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Banquet({ onInquireClick }: BanquetProps) {
  const [activeTab, setActiveTab] = useState("weddings");
  
  const currentCategory = eventCategories.find(cat => cat.id === activeTab) || eventCategories[0];

  return (
    <section id="banquet" className="relative py-24 md:py-32 bg-[#080808] border-t border-accent/10 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-accent/2 blur-[120px] bottom-10 left-10 pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Grand Celebrations
          </span>
          <h2 className="font-display font-light text-4xl sm:text-5xl text-text-white mt-4">
            The Royal <span className="font-normal italic gold-gradient">Banquet Hall</span>
          </h2>
          <p className="text-grey text-sm max-w-xl mx-auto mt-4 font-light">
            Host your weddings, social celebrations, or corporate gatherings in Chandrapur&apos;s most opulent banquet hall setting.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16">
          {eventCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`text-xs font-semibold uppercase tracking-[0.2em] py-3.5 px-6 rounded-full border transition-all duration-300 cursor-pointer ${
                activeTab === category.id
                  ? "bg-accent border-accent text-primary shadow-[0_0_15px_rgba(197,168,92,0.2)]"
                  : "border-accent/20 text-grey hover:text-text-white hover:border-accent"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Dynamic Display Panel */}
        <div className="glass-panel rounded-2xl overflow-hidden p-6 md:p-10 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Info Column */}
              <div className="lg:col-span-6 text-left flex flex-col items-start h-full justify-center">
                <motion.span variants={itemVariants} className="text-[10px] font-bold uppercase tracking-widest text-accent flex items-center gap-1.5 mb-3">
                  <Sparkles className="w-3.5 h-3.5" /> {currentCategory.name} Venue
                </motion.span>
                <motion.h3 variants={itemVariants} className="font-display font-light text-4xl sm:text-5xl text-text-white mb-4">
                  {currentCategory.title}
                </motion.h3>
                
                {/* Seating stat badge */}
                <motion.div variants={itemVariants} className="flex items-center gap-2 bg-accent/5 border border-accent/10 rounded-lg py-2 px-3 mb-6">
                  <Users className="w-4 h-4 text-accent" />
                  <span className="text-xs text-text-white font-medium">
                    Capacity: {currentCategory.capacity}
                  </span>
                </motion.div>

                <motion.p variants={itemVariants} className="text-grey text-xs sm:text-sm leading-relaxed mb-6 font-light">
                  {currentCategory.description}
                </motion.p>

                {/* Highlights checklist */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                  {currentCategory.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center gap-2 text-grey text-xs">
                      <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                      <span className="font-light">{highlight}</span>
                    </div>
                  ))}
                </motion.div>

                {/* Book Inquiry CTA */}
                <motion.div variants={itemVariants}>
                  <Magnetic>
                    <button
                      onClick={() => onInquireClick(currentCategory.id)}
                      className="bg-accent hover:bg-highlight text-primary text-xs font-bold uppercase tracking-[0.2em] py-3.5 px-8 rounded-xl flex items-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(197,168,92,0.1)] cursor-pointer text-center"
                    >
                      Inquire Availability <CalendarRange className="w-4 h-4" />
                    </button>
                  </Magnetic>
                </motion.div>
              </div>

              {/* Photo Column */}
              <motion.div variants={imageVariants} className="lg:col-span-6 relative aspect-video sm:aspect-[16/10] rounded-xl overflow-hidden border border-accent/10 shadow-xl group">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-103"
                  style={{ backgroundImage: `url(${currentCategory.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/20 to-transparent" />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
