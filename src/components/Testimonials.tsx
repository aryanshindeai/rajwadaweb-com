"use client";

import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    {
      name: "Amit Deshmukh",
      role: "Wedding Host",
      rating: 5,
      comment:
        "We hosted our wedding reception at the Royal Banquet Hall of Hotel Rajwada Palace. The traditional decor was absolutely spectacular, and the catering from Rajwada Treat was praised by all 400+ guests. Truly the grandest venue in Chandrapur.",
      initials: "AD",
    },
    {
      name: "Vikram Singhania",
      role: "Corporate Executive",
      rating: 5,
      comment:
        "The Deluxe Executive Room was extremely clean and well-arranged for work. High-speed WiFi was seamless, and the reception desk was highly active, assisting me in booking an early morning safari cab to Tadoba. Highly recommended.",
      initials: "VS",
    },
    {
      name: "Priya Sharma",
      role: "Family Traveler",
      rating: 4,
      comment:
        "We checked into the Royal Palace Suite for a weekend trip. The space is vast, extremely comfortable, and has premium marble bathrooms. Excellent hospitality, responsive room service, and adjacent to refueling pumps.",
      initials: "PS",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section id="reviews" className="relative py-24 bg-primary overflow-hidden border-t border-accent/10">
      {/* Background visual glow */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-accent/2 blur-[100px] top-1/2 left-0 pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block: Google Rating Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col items-start text-left"
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
              Guest Feedback
            </span>
            <h2 className="font-display font-light text-4xl sm:text-5xl text-text-white mt-4 mb-6 leading-tight">
              What Our <br />
              <span className="font-normal italic gold-gradient">Guests Cherish</span>
            </h2>

            {/* Rating Widget Card */}
            <div className="bg-secondary/80 border border-accent/10 p-6 rounded-2xl w-full flex flex-col items-start glow-card-gold backdrop-blur-md">
              <span className="text-[10px] font-bold tracking-wider text-grey uppercase">
                Google Reviews
              </span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-display font-light text-text-white">4.2</span>
                <span className="text-sm text-grey">/ 5.0</span>
              </div>
              <div className="flex text-accent my-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4.5 h-4.5 fill-current ${i < 4 ? "text-accent" : "text-grey/40"}`} />
                ))}
              </div>
              <p className="text-[10px] text-grey leading-relaxed font-light">
                Based on 456+ verified tourist & local guest reviews on Google Maps.
              </p>
            </div>
          </motion.div>

          {/* Right Block: Custom Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 relative"
          >
            <Quote className="absolute -top-10 -left-6 w-20 h-20 text-white/[0.02] pointer-events-none" />

            <div className="min-h-[260px] relative flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-secondary/60 border border-accent/15 p-8 rounded-2xl backdrop-blur-md w-full text-left"
                >
                  <div className="flex text-accent mb-4">
                    {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-current text-accent" />
                    ))}
                  </div>

                  <p className="text-grey text-sm sm:text-base leading-relaxed mb-6 font-light italic">
                    &ldquo;{reviews[activeIndex].comment}&rdquo;
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center font-display font-light text-text-white text-xs">
                      {reviews[activeIndex].initials}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-text-white uppercase tracking-wider">
                        {reviews[activeIndex].name}
                      </h4>
                      <p className="text-xs text-accent uppercase tracking-widest mt-0.5 font-medium">
                        {reviews[activeIndex].role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-end gap-3 mt-8">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-accent/20 flex items-center justify-center text-grey hover:text-text-white hover:border-accent transition-all duration-300 cursor-pointer"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-accent/20 flex items-center justify-center text-grey hover:text-text-white hover:border-accent transition-all duration-300 cursor-pointer"
                aria-label="Next Review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
