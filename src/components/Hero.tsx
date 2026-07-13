"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, Hotel, ChevronRight, Play } from "lucide-react";
import Magnetic from "./ui/Magnetic";

interface HeroProps {
  onBookClick: (prefillData?: any) => void;
}

const backgroundSlides = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1800", // Grand exterior
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1800", // Royal bedroom
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1800", // Grand Banquet Hall
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1800", // Palace lobby
];

export default function Hero({ onBookClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [roomType, setRoomType] = useState("royal");
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (videoLoaded) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [videoLoaded]);

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    onBookClick({ checkIn, checkOut, guests, roomType });
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-primary pt-20">
      {/* Background Video with Graceful Slideshow Fallback */}
      <div className="absolute inset-0 z-0">
        {!videoLoaded && (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.55, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.0, ease: "easeInOut" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${backgroundSlides[currentSlide]})` }}
            />
          </AnimatePresence>
        )}

        {!videoError && (
          <video
            autoPlay
            loop
            muted
            playsInline
            onCanPlay={() => setVideoLoaded(true)}
            onError={() => {
              setVideoError(true);
              setVideoLoaded(false);
            }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              videoLoaded ? "opacity-45 scale-[1.01]" : "opacity-0"
            }`}
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-with-swimming-pool-41662-large.mp4"
              type="video/mp4"
            />
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-hotel-lobby-with-a-luxury-design-and-decor-41656-large.mp4"
              type="video/mp4"
            />
          </video>
        )}
        
        {/* Soft luxury gold and dark gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-primary/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-transparent to-primary/40" />
        {/* Amber spotlight glow overlay */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 relative z-10 flex flex-col items-center justify-center pt-16 pb-28 md:py-24 text-center">
        {/* Rating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 bg-secondary/80 border border-accent/20 rounded-full py-1.5 px-4 mb-8 backdrop-blur-md"
        >
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            ⭐ 4.2/5 Google Rated • 456+ Reviews
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="font-display font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-text-white tracking-wide leading-[1.05] max-w-5xl mb-6">
          <span className="block overflow-hidden py-1">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block"
            >
              Experience Royal Comfort
            </motion.span>
          </span>
          <span className="block overflow-hidden py-1">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-normal italic gold-gradient inline-block"
            >
              Stay in the Heart of Chandrapur
            </motion.span>
          </span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.5 }}
          className="text-grey text-sm sm:text-base md:text-lg tracking-[0.25em] uppercase max-w-2xl mb-12"
        >
          Luxury Rooms • Elegant Banquets • Memorable Hospitality
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.6 }}
          className="flex flex-wrap justify-center items-center gap-6 mb-16"
        >
          <Magnetic>
            <button
              onClick={() => onBookClick()}
              className="bg-accent hover:bg-highlight text-primary text-xs font-bold uppercase tracking-[0.2em] py-4 px-8 rounded-full flex items-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(197,168,92,0.15)] cursor-pointer"
            >
              Book Your Stay <ChevronRight className="w-4 h-4" />
            </button>
          </Magnetic>
          <Magnetic>
            <a
              href="#rooms"
              className="border border-accent/20 hover:border-accent text-text-white hover:text-accent bg-primary/20 hover:bg-primary/40 text-xs font-bold uppercase tracking-[0.2em] py-4 px-8 rounded-full transition-all duration-300 backdrop-blur-sm"
            >
              Explore Rooms
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#gallery"
              className="text-xs font-bold uppercase tracking-[0.2em] text-grey hover:text-accent transition-colors duration-300 flex items-center gap-2 group py-2"
            >
              <span className="w-8 h-8 rounded-full border border-white/10 group-hover:border-accent flex items-center justify-center transition-colors duration-300">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </span>
              Watch Experience
            </a>
          </Magnetic>
        </motion.div>

        {/* Animated Floating Reservation Widget */}
        <motion.form
          onSubmit={handleCheckAvailability}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-5xl glass-luxury rounded-2xl p-4 md:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-left shadow-2xl relative"
        >
          {/* Check-in Date */}
          <div className="flex flex-col gap-1.5 border-b sm:border-b-0 sm:border-r border-accent/10 pb-3 sm:pb-0 pr-0 sm:pr-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-accent flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Check-In
            </span>
            <input
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="bg-transparent text-xs text-text-white outline-none cursor-pointer focus:text-accent transition-colors pt-1 w-full"
            />
          </div>

          {/* Check-out Date */}
          <div className="flex flex-col gap-1.5 border-b sm:border-b-0 lg:border-r border-accent/10 pb-3 sm:pb-0 pr-0 lg:pr-4 lg:pl-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-accent flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Check-Out
            </span>
            <input
              type="date"
              required
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="bg-transparent text-xs text-text-white outline-none cursor-pointer focus:text-accent transition-colors pt-1 w-full"
            />
          </div>

          {/* Guests */}
          <div className="flex flex-col gap-1.5 border-b sm:border-b-0 sm:border-r border-accent/10 pb-3 sm:pb-0 pr-0 sm:pr-4 lg:pl-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-accent flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" /> Guests
            </span>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="bg-transparent text-xs text-text-white outline-none cursor-pointer focus:text-accent transition-colors pt-1 w-full"
              style={{ colorScheme: "dark" }}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5+">5+ Guests</option>
            </select>
          </div>

          {/* Room Type */}
          <div className="flex flex-col gap-1.5 pb-3 sm:pb-0 lg:pl-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-accent flex items-center gap-1.5">
              <Hotel className="w-3.5 h-3.5" /> Room / Event
            </span>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="bg-transparent text-xs text-text-white outline-none cursor-pointer focus:text-accent transition-colors pt-1 w-full"
              style={{ colorScheme: "dark" }}
            >
              <option value="royal">Royal Palace Suite</option>
              <option value="heritage">Heritage Club Room</option>
              <option value="deluxe">Deluxe Executive Room</option>
              <option value="banquet">Banquet Hall Inquiry</option>
            </select>
          </div>

          {/* Action Button */}
          <div className="flex items-center justify-center lg:pl-2">
            <button
              type="submit"
              className="w-full bg-accent hover:bg-highlight text-primary text-[10px] font-bold uppercase tracking-widest py-4 px-4 rounded-xl transition-all duration-300 cursor-pointer text-center"
            >
              Check Availability
            </button>
          </div>
        </motion.form>
      </div>

      {/* Floating Animated Scroll Down Arrow */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-10">
        <span className="text-[9px] uppercase tracking-[0.3em] text-grey font-semibold">Scroll</span>
        <div className="h-8 w-[1.5px] bg-white/10 relative overflow-hidden rounded">
          <div 
            className="absolute top-0 left-0 w-full h-1/2 bg-accent rounded"
            style={{
              animation: "scrollArrow 2s infinite ease-in-out"
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollArrow {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
}
