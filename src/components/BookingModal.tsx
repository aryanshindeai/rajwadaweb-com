"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Users, Hotel, CheckCircle, Loader2, Sparkles, Send } from "lucide-react";
import Magnetic from "./ui/Magnetic";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillData?: {
    checkIn?: string;
    checkOut?: string;
    guests?: string;
    roomType?: string;
  } | null;
}

export default function BookingModal({ isOpen, onClose, prefillData }: BookingModalProps) {
  const [step, setStep] = useState<"form" | "loading" | "confirmed">("form");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    roomType: "royal",
    notes: ""
  });

  const [bookingId, setBookingId] = useState("");

  // Sync prefillData when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep("form");
      setFormData({
        name: "",
        email: "",
        phone: "",
        checkIn: prefillData?.checkIn || "",
        checkOut: prefillData?.checkOut || "",
        guests: prefillData?.guests || "2",
        roomType: prefillData?.roomType || "royal",
        notes: ""
      });
    }
  }, [isOpen, prefillData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("loading");
    
    // Simulate API request
    setTimeout(() => {
      const generatedId = `RP-${Math.floor(100000 + Math.random() * 900000)}`;
      setBookingId(generatedId);
      setStep("confirmed");
    }, 2500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-primary/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-lg w-full bg-secondary border border-accent/20 rounded-2xl overflow-hidden shadow-2xl z-10 text-left"
        >
          {/* Header */}
          <div className="p-6 border-b border-accent/10 flex items-center justify-between">
            <h3 className="font-display text-2xl font-light text-text-white tracking-wider flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              {step === "confirmed" ? "Reservation Confirmed" : "Book Your Stay"}
            </h3>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center text-grey hover:text-accent hover:border-accent transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 md:p-8 max-h-[75vh] overflow-y-auto no-scrollbar">
            
            {/* Form Step */}
            {step === "form" && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                {/* Guest Details */}
                <div className="flex flex-col gap-4">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase">
                    1. Guest Details
                  </span>
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-semibold text-grey uppercase tracking-widest">Full Name</label>
                    <input
                      type="text"
                      required
                      name="name"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="bg-primary/40 border border-accent/10 focus:border-accent outline-none rounded-xl py-3 px-4 text-xs text-text-white transition-all w-full"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-semibold text-grey uppercase tracking-widest">Email Address</label>
                      <input
                        type="email"
                        required
                        name="email"
                        placeholder="e.g. rahul@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-primary/40 border border-accent/10 focus:border-accent outline-none rounded-xl py-3 px-4 text-xs text-text-white transition-all w-full"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-semibold text-grey uppercase tracking-widest">Phone Number</label>
                      <input
                        type="tel"
                        required
                        name="phone"
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="bg-primary/40 border border-accent/10 focus:border-accent outline-none rounded-xl py-3 px-4 text-xs text-text-white transition-all w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Stay & Room Details */}
                <div className="flex flex-col gap-4 border-t border-accent/10 pt-6">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase">
                    2. Stay Preferences
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-semibold text-grey uppercase tracking-widest flex items-center gap-1"><Calendar className="w-3 h-3 text-accent" /> Check-in</label>
                      <input
                        type="date"
                        required
                        name="checkIn"
                        value={formData.checkIn}
                        onChange={handleInputChange}
                        className="bg-primary/40 border border-accent/10 focus:border-accent outline-none rounded-xl py-3 px-4 text-xs text-text-white transition-all w-full"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-semibold text-grey uppercase tracking-widest flex items-center gap-1"><Calendar className="w-3 h-3 text-accent" /> Check-out</label>
                      <input
                        type="date"
                        required
                        name="checkOut"
                        value={formData.checkOut}
                        onChange={handleInputChange}
                        className="bg-primary/40 border border-accent/10 focus:border-accent outline-none rounded-xl py-3 px-4 text-xs text-text-white transition-all w-full"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-semibold text-grey uppercase tracking-widest flex items-center gap-1"><Users className="w-3 h-3 text-accent" /> Guests</label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        className="bg-primary/40 border border-accent/10 focus:border-accent outline-none rounded-xl py-3 px-4 text-xs text-text-white transition-all w-full"
                        style={{ colorScheme: "dark" }}
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5+">5+ Guests</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-semibold text-grey uppercase tracking-widest flex items-center gap-1"><Hotel className="w-3 h-3 text-accent" /> Suite Selection</label>
                      <select
                        name="roomType"
                        value={formData.roomType}
                        onChange={handleInputChange}
                        className="bg-primary/40 border border-accent/10 focus:border-accent outline-none rounded-xl py-3 px-4 text-xs text-text-white transition-all w-full"
                        style={{ colorScheme: "dark" }}
                      >
                        <option value="royal">Royal Palace Suite</option>
                        <option value="heritage">Heritage Club Room</option>
                        <option value="deluxe">Deluxe Executive Room</option>
                        <option value="banquet">Banquet Hall Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-semibold text-grey uppercase tracking-widest">Special Requests / Notes</label>
                    <textarea
                      name="notes"
                      rows={2}
                      placeholder="e.g. Vegetarian food preferences, airport transfers, decor themes..."
                      value={formData.notes}
                      onChange={handleInputChange}
                      className="bg-primary/40 border border-accent/10 focus:border-accent outline-none rounded-xl py-3 px-4 text-xs text-text-white transition-all w-full resize-none"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-highlight text-primary text-xs font-bold uppercase tracking-[0.2em] py-4 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(197,168,92,0.15)] flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  Send Booking Request <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            {/* Loading Step */}
            {step === "loading" && (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
                <Loader2 className="w-12 h-12 text-accent animate-spin" />
                <div>
                  <h4 className="font-display text-xl font-light text-text-white uppercase tracking-wider mb-2">
                    Validating Availability
                  </h4>
                  <p className="text-grey text-xs font-light">
                    Connecting to the Palace booking ledger. Please hold on...
                  </p>
                </div>
              </div>
            )}

            {/* Confirmed Step */}
            {step === "confirmed" && (
              <div className="flex flex-col gap-6 text-center">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-accent animate-pulse" />
                  </div>
                </div>

                <div>
                  <h4 className="font-display text-2xl font-light text-text-white uppercase tracking-widest mb-1.5">
                    Request Received
                  </h4>
                  <p className="text-grey text-xs font-light px-4">
                    Your luxury stay booking request has been locked in. Our reception desk will contact you via phone within 15 minutes to confirm availability and finalize arrangements.
                  </p>
                </div>

                {/* Reciept card details */}
                <div className="glass-panel p-6 rounded-xl text-left flex flex-col gap-4 border border-accent/10">
                  <div className="flex justify-between items-center border-b border-accent/10 pb-3">
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
                      Reservation Reference
                    </span>
                    <span className="text-xs font-semibold text-text-white font-mono">
                      {bookingId}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-xs">
                    <div>
                      <p className="text-[10px] text-grey uppercase tracking-widest">Guest Name</p>
                      <p className="font-semibold text-text-white mt-0.5">{formData.name}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-grey uppercase tracking-widest">Selected Suite</p>
                      <p className="font-semibold text-text-white mt-0.5 capitalize">
                        {formData.roomType === "royal" ? "Royal Palace Suite" : 
                         formData.roomType === "heritage" ? "Heritage Club Room" : 
                         formData.roomType === "deluxe" ? "Deluxe Executive Room" : "Banquet Hall Event"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-grey uppercase tracking-widest">Check-In Date</p>
                      <p className="font-semibold text-text-white mt-0.5">{formData.checkIn || "To be confirmed"}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-grey uppercase tracking-widest">Check-Out Date</p>
                      <p className="font-semibold text-text-white mt-0.5">{formData.checkOut || "To be confirmed"}</p>
                    </div>
                  </div>
                </div>

                {/* Close modal */}
                <Magnetic>
                  <button
                    onClick={onClose}
                    className="w-full bg-accent hover:bg-highlight text-primary text-xs font-bold uppercase tracking-[0.2em] py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
                  >
                    Finish & Close
                  </button>
                </Magnetic>
              </div>
            )}
            
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
