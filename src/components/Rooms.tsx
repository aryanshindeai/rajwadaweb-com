"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Layout, Eye, Coffee, Check, Maximize2, X } from "lucide-react";
import Magnetic from "./ui/Magnetic";

interface RoomsProps {
  onBookClick: (roomType: string) => void;
}

const roomsData = [
  {
    id: "royal",
    name: "Royal Palace Suite",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800",
    size: "850 sq ft",
    view: "Palace Gardens",
    capacity: "3 Guests Max (King Bed)",
    description: "Indulge in absolute opulence. The Royal Palace Suite features a separate master lounge, rich traditional woodwork, private workspace, a luxurious Italian marble bathroom with a deep soaking tub, and custom-threaded cotton bedding.",
    amenities: ["King Bed", "Private Lounge", "Deep Soaking Tub", "Complimentary High-speed WiFi", "HD Smart TV", "Premium Espresso Machine", "Mini Bar & Snacks", "24/7 Butler Service"],
    gallery: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800"
    ]
  },
  {
    id: "heritage",
    name: "Heritage Club Room",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800",
    size: "520 sq ft",
    view: "Courtyard & Fountains",
    capacity: "2 Guests Max (King Bed)",
    description: "Designed for travelers who appreciate culture and comfort. Embellished with classic Indian heritage accents and warm luxury fabrics, the Heritage Club Room provides an inviting setting for relaxation and work.",
    amenities: ["King Bed", "Courtyard View Balcony", "Luxurious Walk-in Shower", "Complimentary High-speed WiFi", "Smart TV", "Tea & Coffee Maker", "Minibar", "In-room Safe"],
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800"
    ]
  },
  {
    id: "deluxe",
    name: "Deluxe Executive Room",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800",
    size: "420 sq ft",
    view: "City & Pool View",
    capacity: "2 Guests Max (Queen Bed)",
    description: "Efficiently planned for the modern professional or corporate traveler. Offering smooth connectivity, a modern ergonomic desk space, dynamic light settings, and a plush Queen bed ensuring a restful sleep.",
    amenities: ["Queen Bed", "Ergonomic Desk & Chair", "Walk-in Shower", "Complimentary High-speed WiFi", "Smart TV", "Coffee Station", "In-room Electronic Safe"],
    gallery: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=800"
    ]
  }
];

export default function Rooms({ onBookClick }: RoomsProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<{ [key: string]: number }>({
    royal: 0,
    heritage: 0,
    deluxe: 0
  });

  const [lightboxRoom, setLightboxRoom] = useState<typeof roomsData[0] | null>(null);

  const handlePhotoNav = (roomId: string, index: number) => {
    setActivePhotoIndex(prev => ({
      ...prev,
      [roomId]: index
    }));
  };

  return (
    <section id="rooms" className="relative py-24 md:py-32 bg-secondary border-t border-accent/10">
      {/* Subtle gold decoration background circle */}
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] rounded-full bg-accent/2 blur-[100px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Accommodations
          </span>
          <h2 className="font-display font-light text-4xl sm:text-5xl text-text-white mt-4">
            Our Luxury <span className="font-normal italic gold-gradient">Sanctuaries</span>
          </h2>
          <p className="text-grey text-sm max-w-xl mx-auto mt-4 font-light">
            Each room at Hotel Rajwada Palace is designed to elevate your stay. Indulge in classic royal aesthetics blended with modern luxury amenities.
          </p>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {roomsData.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel rounded-2xl overflow-hidden flex flex-col h-full hover:border-accent/20 transition-all duration-500 group"
            >
              {/* Image Slider Wrapper */}
              <div className="relative aspect-[4/3] overflow-hidden bg-primary w-full border-b border-accent/5">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-750 group-hover:scale-105"
                  style={{ backgroundImage: `url(${room.gallery[activePhotoIndex[room.id]]})` }}
                />
                
                {/* Lightbox Trigger */}
                <button
                  onClick={() => setLightboxRoom(room)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-primary/70 backdrop-blur-md flex items-center justify-center border border-white/10 hover:border-accent text-grey hover:text-accent transition-all duration-300 z-10 cursor-pointer"
                  aria-label="View room gallery"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                {/* Slider Indicators */}
                <div className="absolute bottom-4 left-4 flex gap-1.5 z-10">
                  {room.gallery.map((_, pIdx) => (
                    <button
                      key={pIdx}
                      onClick={() => handlePhotoNav(room.id, pIdx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activePhotoIndex[room.id] === pIdx ? "w-6 bg-accent" : "w-1.5 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Room Info */}
              <div className="p-6 md:p-8 flex flex-col flex-grow text-left">
                <div className="flex justify-between items-start gap-2 mb-4">
                  <h3 className="font-display text-2xl font-light text-text-white group-hover:text-accent transition-colors duration-300">
                    {room.name}
                  </h3>
                </div>

                {/* Specs list */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-accent/10 mb-6 text-grey text-[10px] uppercase font-semibold tracking-wider">
                  <div className="flex items-center gap-1.5">
                    <Layout className="w-3.5 h-3.5 text-accent" /> {room.size}
                  </div>
                  <div className="flex items-center gap-1.5 justify-center">
                    <Eye className="w-3.5 h-3.5 text-accent" /> {room.view}
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <Users className="w-3.5 h-3.5 text-accent" /> {room.id === "royal" ? "3 Guests" : "2 Guests"}
                  </div>
                </div>

                <p className="text-grey text-xs sm:text-sm leading-relaxed mb-6 font-light">
                  {room.description}
                </p>

                {/* Quick Check Amenities */}
                <div className="grid grid-cols-2 gap-2 mb-8 mt-auto">
                  {room.amenities.slice(0, 4).map((amenity, amIdx) => (
                    <div key={amIdx} className="flex items-center gap-1.5 text-grey text-xs">
                      <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span className="truncate font-light">{amenity}</span>
                    </div>
                  ))}
                </div>

                {/* Book Trigger Button */}
                <Magnetic>
                  <button
                    onClick={() => onBookClick(room.id)}
                    className="w-full bg-accent hover:bg-highlight text-primary text-xs font-bold uppercase tracking-[0.2em] py-3.5 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(197,168,92,0.1)] cursor-pointer text-center"
                  >
                    Book Your Stay
                  </button>
                </Magnetic>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Gallery Modal */}
      <AnimatePresence>
        {lightboxRoom && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/95 backdrop-blur-md p-6">
            <button
              onClick={() => setLightboxRoom(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-text-white hover:text-accent hover:border-accent transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="max-w-5xl w-full flex flex-col items-center">
              <h3 className="font-display text-3xl font-light text-text-white mb-6 uppercase tracking-widest text-center">
                {lightboxRoom.name} - Gallery
              </h3>
              
              <div className="w-full aspect-[16/10] max-h-[70vh] relative rounded-2xl overflow-hidden border border-accent/20">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-500"
                  style={{ backgroundImage: `url(${lightboxRoom.gallery[activePhotoIndex[lightboxRoom.id]]})` }}
                />
              </div>

              {/* Thumbnails list */}
              <div className="flex gap-4 mt-6">
                {lightboxRoom.gallery.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => handlePhotoNav(lightboxRoom.id, index)}
                    className={`w-20 h-14 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      activePhotoIndex[lightboxRoom.id] === index ? "border-accent scale-105" : "border-white/10 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`thumbnail-${index}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
