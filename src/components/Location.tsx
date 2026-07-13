"use client";

import { motion } from "framer-motion";
import { MapPin, Compass, Train, Fuel, Phone, Clock, ExternalLink, MessageCircle, Navigation } from "lucide-react";
import Magnetic from "./ui/Magnetic";

export default function Location() {
  const attractions = [
    {
      icon: Compass,
      name: "Tadoba Tiger Reserve (Moharli Gate)",
      distance: "15 Mins Drive",
      desc: "The primary entry gate for tiger safaris and wildlife tourism.",
    },
    {
      icon: Train,
      name: "Chandrapur Junction Railway Station",
      distance: "10 Mins Drive",
      desc: "Main railway connectivity hub linking major Indian cities.",
    },
    {
      icon: Fuel,
      name: "Sargam Petrol Pump",
      distance: "Adjacent / Beside",
      desc: "Immediate fueling and convenience access for self-driving guests.",
    },
    {
      icon: MapPin,
      name: "Major Gate Transit Road",
      distance: "Immediate / Near",
      desc: "Seamless entry connecting Durgapur Road with Tadoba Road.",
    }
  ];

  return (
    <section id="location" className="relative py-24 md:py-32 bg-[#080808] border-t border-accent/10 overflow-hidden">
      {/* Background decoration blur */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-accent/2 blur-[120px] top-10 left-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Location & Directions
          </span>
          <h2 className="font-display font-light text-4xl sm:text-5xl text-text-white mt-4">
            Find Hotel <span className="font-normal italic gold-gradient">Rajwada Palace</span>
          </h2>
          <p className="text-grey text-sm max-w-xl mx-auto mt-4 font-light">
            Conveniently situated beside Sargam Petrol Pump on Durgapur Road, Urjanagar, Chandrapur.
          </p>
        </div>

        {/* Top Grid: Map + Premium Actions Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          
          {/* Left: Map Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl overflow-hidden border border-accent/15 shadow-2xl relative aspect-video w-full min-h-[380px] lg:min-h-[480px] bg-secondary"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14945.309000109033!2d79.28827725!3d20.0073238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2b2170362f6b8b%3A0xe54d9b4b0e8b2bd3!2sHotel%20Rajwada%20Palace!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(100%)" }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Rajwada Palace Location Map"
            />
          </motion.div>

          {/* Right: Contact & Action Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glass-luxury rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-accent/15 shadow-2xl text-left"
          >
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase block mb-1">
                Luxury Hospitality
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-light text-text-white mb-6 uppercase tracking-wider">
                Hotel Rajwada Palace
              </h3>

              {/* Info Details */}
              <div className="flex flex-col gap-5 text-grey text-xs sm:text-sm mb-8">
                
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-text-white uppercase tracking-wider text-[10px] mb-1">
                      Address Location
                    </h4>
                    <p className="font-light leading-relaxed">
                      Near Major Gate, Beside Sargam Petrol Pump, Durgapur Road, Tadoba Road, Tukum, Urjanagar, Maharashtra 442401
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-text-white uppercase tracking-wider text-[10px] mb-1">
                      Direct Phone
                    </h4>
                    <p className="font-light text-text-white font-medium">
                      +91 99210 19664
                    </p>
                  </div>
                </div>

                {/* Checkin / Checkout */}
                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div className="grid grid-cols-2 gap-4 w-full">
                    <div>
                      <h4 className="font-semibold text-text-white uppercase tracking-wider text-[10px] mb-0.5">
                        Check-In
                      </h4>
                      <p className="font-light">12:00 PM</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-white uppercase tracking-wider text-[10px] mb-0.5">
                        Check-Out
                      </h4>
                      <p className="font-light">12:00 PM</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Actions Block */}
            <div className="flex flex-col gap-4 mt-auto">
              
              {/* Primary Get Directions */}
              <Magnetic>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Hotel+Rajwada+Palace+Urjanagar+Maharashtra+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-accent hover:bg-highlight text-primary text-xs font-bold uppercase tracking-[0.2em] py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(197,168,92,0.15)] text-center cursor-pointer"
                >
                  <Navigation className="w-4 h-4 text-primary fill-current" /> Get Directions
                </a>
              </Magnetic>

              {/* Secondary Actions Grid */}
              <div className="grid grid-cols-3 gap-2">
                <a
                  href="https://maps.google.com/?q=Hotel+Rajwada+Palace+Urjanagar+Maharashtra+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-accent/20 hover:border-accent bg-primary/20 hover:bg-primary/40 text-[9px] font-bold uppercase tracking-wider py-3 rounded-lg text-text-white transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4 text-accent" /> Open Map
                </a>
                <a
                  href="tel:+919921019664"
                  className="border border-accent/20 hover:border-accent bg-primary/20 hover:bg-primary/40 text-[9px] font-bold uppercase tracking-wider py-3 rounded-lg text-text-white transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-accent" /> Call Hotel
                </a>
                <a
                  href="https://wa.me/919921019664?text=I%20am%20interested%20in%20booking%20a%20stay%20at%20Hotel%20Rajwada%20Palace."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-accent/20 hover:border-accent bg-primary/20 hover:bg-primary/40 text-[9px] font-bold uppercase tracking-wider py-3 rounded-lg text-text-white transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-accent" /> WhatsApp
                </a>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Bottom Grid: Attractions Info */}
        <div className="border-t border-accent/10 pt-16">
          <h4 className="font-display font-light text-xl text-text-white mb-10 text-left">
            Nearby Transit & Attractions
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {attractions.map((att, idx) => {
              const IconComponent = att.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                  className="flex gap-4 p-4 rounded-xl border border-accent/5 bg-secondary/20 hover:border-accent/15 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-lg bg-accent/5 border border-accent/20 flex items-center justify-center shrink-0">
                    <IconComponent className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <div className="flex flex-col gap-0.5">
                      <h5 className="font-display text-sm font-normal text-text-white">
                        {att.name}
                      </h5>
                      <span className="text-[9px] text-accent font-semibold tracking-wider uppercase mt-1">
                        {att.distance}
                      </span>
                    </div>
                    <p className="text-grey text-xs mt-2 leading-relaxed font-light">
                      {att.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
