"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, ShieldCheck, Award, Heart, Sparkles } from "lucide-react";
import Image from "next/image";
import TiltCard from "./ui/TiltCard";

export default function About() {
  const highlights = [
    {
      icon: Compass,
      title: "Gateway to Tadoba",
      desc: "Perfectly positioned for wildlife adventurers, providing direct transit and travel assistance to the Tadoba-Andhari Tiger Reserve entry gates.",
    },
    {
      icon: ShieldCheck,
      title: "Royal Comfort",
      desc: "Plush, well-appointed guest suites designed to evoke grand palace living, blended with modern luxury amenities.",
    },
    {
      icon: Award,
      title: "Impeccable Service",
      desc: "A warm, dedicated concierge team committed to organizing flawless wedding ceremonies, corporate dinners, and custom travel arrangements.",
    },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 bg-[#080808] border-t border-accent/10 overflow-hidden">
      {/* Background radial gold glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-accent/2 blur-[120px] top-1/4 -left-48 pointer-events-none animate-pulse-glow" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-accent/2 blur-[100px] bottom-1/4 -right-48 pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Images Grid */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 relative">
            {/* Ambient blur backplate */}
            <div className="absolute inset-0 bg-accent/5 blur-[50px] rounded-full -z-10" />

            {/* Main Portrait Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-8 relative aspect-[3/4] rounded-2xl overflow-hidden border border-accent/20 shadow-2xl group"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
            </motion.div>

            {/* Offset Landscape Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-6 col-start-6 absolute bottom-8 aspect-video rounded-2xl overflow-hidden border border-accent/20 shadow-2xl z-10 group"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
            </motion.div>
          </div>

          {/* Right Side: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-accent" /> Introducing The Palace
            </span>
            <h2 className="font-display font-light text-4xl sm:text-5xl text-text-white mt-4 mb-6 leading-tight">
              Where Royal Heritage Meets <br />
              <span className="font-normal italic gold-gradient">Modern Indulgence.</span>
            </h2>
            <p className="text-grey text-base sm:text-lg leading-relaxed mb-6 font-light">
              Hotel Rajwada Palace is Chandrapur&apos;s finest luxury sanctuary. Crafted with architectural grandeur reminiscent of grand royal estates, we provide travelers and wedding guests with a retreat of unmatched comfort.
            </p>
            <p className="text-grey text-sm leading-relaxed mb-8 font-light">
              Located on Durgapur Road, Tukum, our property serves as the ideal hub for tourists embarking on Tadoba Tiger Safaris, couples planning their dream palace wedding, or executives seeking a quiet, sophisticated stay.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-6 w-full border-t border-accent/15 pt-8 mb-8">
              <div>
                <p className="text-3xl md:text-4xl font-display font-light text-accent">4.2★</p>
                <p className="text-[10px] text-grey uppercase tracking-widest mt-1">Google Rating</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-display font-light text-accent">456+</p>
                <p className="text-[10px] text-grey uppercase tracking-widest mt-1">Happy Guests Reviews</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          {highlights.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <TiltCard
                  glowColor="rgba(197, 168, 92, 0.15)"
                  className="glass-panel p-8 rounded-2xl flex flex-col items-start text-left hover:border-accent/30 transition-colors duration-300 w-full h-full"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                    <IconComponent className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-display text-xl font-normal text-text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-grey text-xs sm:text-sm leading-relaxed font-light">
                    {item.desc}
                  </p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
