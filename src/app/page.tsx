"use client";

import React, { useState } from "react";
import LenisProvider from "@/components/LenisProvider";
import LoadingScreen from "@/components/LoadingScreen";
import ThreeParticles from "@/components/ThreeParticles";
import MouseGlow from "@/components/MouseGlow";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Banquet from "@/components/Banquet";
import Dining from "@/components/Dining";
import Facilities from "@/components/Facilities";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<any>(null);

  const handleOpenBooking = (prefill: any = null) => {
    // If roomType is a simple string, map it to the structure needed by the modal
    if (typeof prefill === "string") {
      setBookingPrefill({ roomType: prefill });
    } else {
      setBookingPrefill(prefill);
    }
    setIsBookingOpen(true);
  };

  return (
    <>
      {/* Preloading Screen */}
      <LoadingScreen onComplete={() => setLoading(false)} />
      
      {!loading && (
        <LenisProvider>
          {/* Ambient Visual Effects */}
          <ThreeParticles />
          <MouseGlow />
          
          {/* Header Navigation */}
          <Navbar onBookClick={() => handleOpenBooking()} />
          
          {/* Page Sections */}
          <main className="relative z-10 w-full min-h-screen">
            <Hero onBookClick={handleOpenBooking} />
            <About />
            <Rooms onBookClick={handleOpenBooking} />
            <Banquet onInquireClick={(eventCat) => handleOpenBooking({ roomType: "banquet", notes: `Inquiry regarding ${eventCat} celebrations.` })} />
            <Dining />
            <Facilities />
            <Gallery />
            <Testimonials />
            <Location />
            <Contact />
          </main>
          
          {/* Footer Navigation */}
          <Footer />

          {/* Booking / Inquiries Modal */}
          <BookingModal 
            isOpen={isBookingOpen} 
            onClose={() => setIsBookingOpen(false)} 
            prefillData={bookingPrefill}
          />
        </LenisProvider>
      )}
    </>
  );
}
