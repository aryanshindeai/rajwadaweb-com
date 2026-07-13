"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export default function TiltCard({
  children,
  className = "",
  glowColor = "rgba(255, 45, 45, 0.15)"
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowPosition, setGlowPosition] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    
    // Rotate max 10deg in either direction
    const rx = -((y - height / 2) / height) * 10;
    const ry = ((x - width / 2) / width) * 10;
    
    setRotateX(rx);
    setRotateY(ry);
    setGlowPosition({ x, y });
  };

  const handleMouseEnter = () => setHovered(true);
  
  const handleMouseLeave = () => {
    setHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: hovered ? rotateX : 0,
        rotateY: hovered ? rotateY : 0,
        scale: hovered ? 1.015 : 1,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className={`relative overflow-hidden rounded-xl border border-white/5 bg-secondary p-6 cursor-pointer shadow-[0_4px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-shadow duration-300 ${className}`}
    >
      {/* Ambient spot glow following the cursor */}
      <div
        className="absolute pointer-events-none rounded-full blur-[40px] transition-opacity duration-300 z-10"
        style={{
          width: "160px",
          height: "160px",
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(0,0,0,0) 80%)`,
          left: `${glowPosition.x - 80}px`,
          top: `${glowPosition.y - 80}px`,
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Dynamic light reflection (glare) overlay */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-20 mix-blend-overlay"
        style={{
          background: `linear-gradient(${135 - rotateY * 5}deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 65%)`,
          opacity: hovered ? 1 : 0,
        }}
      />
      
      {/* 3D perspective physical content layer */}
      <div style={{ transform: "translateZ(30px)" }} className="relative z-30 w-full h-full">
        {children}
      </div>
    </motion.div>
  );
}
