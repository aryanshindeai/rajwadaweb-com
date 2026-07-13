"use client";

import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";

const filters = [
  { id: "all", name: "All Experiences" },
  { id: "rooms", name: "Suites & Rooms" },
  { id: "banquets", name: "Banquets & Weddings" },
  { id: "dining", name: "Fine Dining" },
  { id: "exterior", name: "Palace Exterior & Lobby" }
];

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800",
    category: "exterior",
    title: "Palace Exterior - Golden Hour",
    size: "col-span-1 row-span-1 lg:col-span-2 lg:row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800",
    category: "rooms",
    title: "Royal Palace Suite",
    size: "col-span-1 row-span-2"
  },
  {
    src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800",
    category: "banquets",
    title: "Grand Banquet Weding Decor",
    size: "col-span-1 row-span-1 lg:col-span-2 lg:row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800",
    category: "dining",
    title: "Table Arrangement - Rajwada Treat",
    size: "col-span-1 row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800",
    category: "exterior",
    title: "The Palace Reception",
    size: "col-span-1 row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800",
    category: "dining",
    title: "Gourmet Platter Experience",
    size: "col-span-1 row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800",
    category: "rooms",
    title: "Royal Suite Living Room",
    size: "col-span-1 row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800",
    category: "banquets",
    title: "Corporate Seminar Layout",
    size: "col-span-1 row-span-1 lg:col-span-2 lg:row-span-1"
  }
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="relative py-24 bg-primary overflow-hidden border-t border-accent/10">
      {/* Background ambient lighting */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-accent/2 blur-[120px] bottom-10 -left-10 pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Visual Tour
          </span>
          <h2 className="font-display font-light text-4xl sm:text-5xl text-text-white mt-4">
            Palace <span className="font-normal italic gold-gradient">Gallery</span>
          </h2>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`py-2.5 px-6 rounded-full text-[10px] font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeFilter === f.id
                  ? "bg-accent text-primary shadow-[0_0_15px_rgba(197,168,92,0.25)]"
                  : "bg-white/5 border border-white/10 hover:bg-white/10 text-grey hover:text-text-white"
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>

        {/* Masonry Layout Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          {filteredItems.map((item, idx) => (
            <div
              key={idx}
              className={`relative overflow-hidden rounded-2xl border border-accent/10 bg-secondary group cursor-pointer ${item.size}`}
              onClick={() => setSelectedImage(item.src)}
            >
              {/* Slide overlay info on hover */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex flex-col justify-end p-6 text-left">
                <ZoomIn className="w-5 h-5 text-accent mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500" />
                <h4 className="font-display text-lg font-light text-text-white uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {item.title}
                </h4>
                <p className="text-[9px] text-accent uppercase tracking-[0.2em] mt-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100 font-semibold">
                  {item.category}
                </p>
              </div>

              {/* Background Image */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-750"
              />
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Viewer portal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-text-white hover:text-accent hover:border-accent transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative w-full max-w-4xl h-[70vh] flex items-center justify-center">
            <img
              src={selectedImage}
              alt="Enlarged View"
              className="max-w-full max-h-full object-contain rounded-lg border border-accent/20"
            />
          </div>
        </div>
      )}
    </section>
  );
}
