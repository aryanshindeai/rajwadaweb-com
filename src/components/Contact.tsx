"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Send, CheckCircle2, Inbox } from "lucide-react";
import Magnetic from "./ui/Magnetic";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^[0-9]{10}$/, "Phone must be exactly 10 digits"),
  inquiryType: z.string(),
  message: z.string().min(8, "Message must be at least 8 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      inquiryType: "stay"
    }
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Mock network lag
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-24 bg-primary overflow-hidden border-t border-accent/10">
      {/* Background glow bottom-right */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-accent/2 blur-[120px] bottom-0 right-0 pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Inquire & Connect
          </span>
          <h2 className="font-display font-light text-4xl sm:text-5xl text-text-white mt-4">
            Plan Your <span className="font-normal italic gold-gradient">Palace Stay</span>
          </h2>
        </motion.div>

        {/* Info Cards vs Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          
          {/* Info Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-12 text-left"
          >
            <div className="flex flex-col gap-8 text-grey text-xs sm:text-sm">
              
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-text-white uppercase tracking-wider text-xs mb-1">
                    The Palace Address
                  </h4>
                  <p className="font-light">Near Major Gate, Beside Sargam Petrol Pump,</p>
                  <p className="font-light">Durgapur Road, Tadoba Road, Tukum, Urjanagar,</p>
                  <p className="font-light">Maharashtra, India 442401</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-text-white uppercase tracking-wider text-xs mb-1">
                    Direct Concierge Line
                  </h4>
                  <p className="hover:text-accent transition-colors duration-300 font-light">
                    <a href="tel:+919921019664">+91 99210 19664</a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                  <Inbox className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-text-white uppercase tracking-wider text-xs mb-1">
                    Electronic Mail
                  </h4>
                  <p className="hover:text-accent transition-colors duration-300 font-light">
                    <a href="mailto:contact@hotelrajwada.com">contact@hotelrajwada.com</a>
                  </p>
                </div>
              </div>

              {/* Timings */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-text-white uppercase tracking-wider text-xs mb-1">
                    Timeline Rules
                  </h4>
                  <p className="font-light">Check-In: 12:00 PM</p>
                  <p className="font-light">Check-Out: 12:00 PM</p>
                  <p className="text-accent font-medium mt-1">24x7 Help Desk Support</p>
                </div>
              </div>

            </div>

            <div className="glass-panel p-6 rounded-2xl border border-accent/10 text-left">
              <span className="text-[10px] font-bold text-accent uppercase tracking-widest block mb-2">
                Tadoba Tourism Halt
              </span>
              <p className="text-grey text-xs leading-relaxed font-light">
                We organize private vehicle transfers and local tour guide contacts directly for guests staying at the palace. Ask our travel assistance desk.
              </p>
            </div>
          </motion.div>

          {/* Contact Input Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-secondary/40 border border-accent/10 p-6 md:p-8 rounded-3xl backdrop-blur-md flex flex-col justify-center text-left"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-accent mb-4 animate-bounce" />
                <h3 className="font-display text-2xl font-light text-text-white uppercase tracking-wider mb-2">
                  Inquiry Sent Successfully
                </h3>
                <p className="text-grey text-xs sm:text-sm max-w-sm font-light">
                  Thank you for reaching out to Hotel Rajwada Palace. Our relations executive will call you within 15 minutes to address your request.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-grey">
                      Your Name
                    </label>
                    <input
                      type="text"
                      {...register("name")}
                      placeholder="e.g. Rahul Sharma"
                      className="bg-primary/40 border border-accent/10 focus:border-accent text-text-white py-3.5 px-4 rounded-xl text-xs focus:outline-none transition-all duration-300"
                    />
                    {errors.name && (
                      <span className="text-[9px] text-accent font-bold tracking-wider uppercase animate-pulse">
                        {errors.name.message}
                      </span>
                    )}
                  </div>

                  {/* Phone Input */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-grey">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      {...register("phone")}
                      placeholder="10-digit mobile number"
                      className="bg-primary/40 border border-accent/10 focus:border-accent text-text-white py-3.5 px-4 rounded-xl text-xs focus:outline-none transition-all duration-300"
                    />
                    {errors.phone && (
                      <span className="text-[9px] text-accent font-bold tracking-wider uppercase animate-pulse">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email Input */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-grey">
                      Email Address
                    </label>
                    <input
                      type="email"
                      {...register("email")}
                      placeholder="e.g. rahul@example.com"
                      className="bg-primary/40 border border-accent/10 focus:border-accent text-text-white py-3.5 px-4 rounded-xl text-xs focus:outline-none transition-all duration-300"
                    />
                    {errors.email && (
                      <span className="text-[9px] text-accent font-bold tracking-wider uppercase animate-pulse">
                        {errors.email.message}
                      </span>
                    )}
                  </div>

                  {/* Inquiry Type Selection */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-grey">
                      Inquiry Type
                    </label>
                    <select
                      {...register("inquiryType")}
                      className="bg-primary/40 border border-accent/10 focus:border-accent text-text-white py-3.5 px-4 rounded-xl text-xs focus:outline-none transition-all duration-300 cursor-pointer"
                      style={{ colorScheme: "dark" }}
                    >
                      <option value="stay">Luxury Room Booking</option>
                      <option value="wedding">Wedding Banquet Service</option>
                      <option value="corporate">Corporate Event Venue</option>
                      <option value="dining">Dining / Catering Reservation</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>
                </div>

                {/* Message TextArea */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-grey">
                    Message / Special Requests
                  </label>
                  <textarea
                    rows={4}
                    {...register("message")}
                    placeholder="Provide details about dates, guests, or decor specifications..."
                    className="bg-primary/40 border border-accent/10 focus:border-accent text-text-white py-3.5 px-4 rounded-xl text-xs focus:outline-none resize-none transition-all duration-300"
                  />
                  {errors.message && (
                    <span className="text-[9px] text-accent font-bold tracking-wider uppercase animate-pulse">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Submit action */}
                <div className="mt-4">
                  <Magnetic className="w-full sm:w-auto">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-accent hover:bg-highlight text-primary text-xs font-bold uppercase tracking-widest py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(197,168,92,0.15)] disabled:opacity-50 w-full sm:w-auto cursor-pointer"
                    >
                      {isSubmitting ? "Sending Request..." : "Submit Inquiry"} <Send className="w-4 h-4" />
                    </button>
                  </Magnetic>
                </div>

              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
