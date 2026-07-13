"use client";

import React from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed, Sparkles, Clock, ConciergeBell } from "lucide-react";
import TiltCard from "./ui/TiltCard";

export default function Dining() {
  const experiences = [
    {
      icon: UtensilsCrossed,
      title: "Rajwada Treat Restaurant",
      desc: "Our signature multi-cuisine dining hall serves a grand array of authentic regional Indian delicacies, premium tandoori specialties, and gourmet global dishes crafted by elite chefs.",
    },
    {
      icon: ConciergeBell,
      title: "Suite Room Service",
      desc: "Indulge in a curated dining experience delivered directly to your guest suite. Available around the clock to satisfy your cravings with hot, freshly prepared luxury dishes.",
    },
    {
      icon: Clock,
      title: "Grand Event Catering",
      desc: "Delight your wedding guests or corporate attendees. We curate extensive silver-service buffets, custom dessert tables, mocktail bars, and traditional sweet platters.",
    }
  ];

  return (
    <section id="dining" className="relative py-24 md:py-32 bg-secondary border-t border-accent/10 overflow-hidden">
      {/* Background ambient gold spots */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-accent/2 blur-[90px] top-10 right-10 pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Split Layout Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20 text-left">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
              Culinary Artistry
            </span>
            <h2 className="font-display font-light text-4xl sm:text-5xl text-text-white mt-4">
              A Symphony of <span className="font-normal italic gold-gradient">Flavors</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-grey text-sm font-light leading-relaxed">
              Experience the finest epicurean delights in Chandrapur. From royal wedding banquets to private late-night in-room dining, our chefs prepare every meal with passion and precision.
            </p>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Experiences List */}
          <div className="lg:col-span-6 flex flex-col gap-8 text-left">
            {experiences.map((exp, idx) => {
              const IconComp = exp.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <TiltCard
                    glowColor="rgba(197, 168, 92, 0.12)"
                    className="flex gap-6 items-start p-6 rounded-2xl glass-panel hover:border-accent/20 transition-all duration-300 w-full"
                  >
                    <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-normal text-text-white mb-2">
                        {exp.title}
                      </h3>
                      <p className="text-grey text-xs sm:text-sm leading-relaxed font-light">
                        {exp.desc}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Immersive Images */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-[3/4] rounded-2xl overflow-hidden border border-accent/10 shadow-lg group relative"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: "url(https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-[10px] uppercase tracking-widest text-accent font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Gourmet
                </span>
                <p className="text-sm font-display text-text-white mt-1">Authentic regional platter</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-[3/4] rounded-2xl overflow-hidden border border-accent/10 shadow-lg group relative mt-8"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-[10px] uppercase tracking-widest text-accent font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Dining Area
                </span>
                <p className="text-sm font-display text-text-white mt-1">Exquisite table arrangements</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
