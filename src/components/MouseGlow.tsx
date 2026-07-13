"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MouseGlow() {
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(-150);
  const mouseY = useMotionValue(-150);

  // Config spring dynamics for smooth lag-follow cursor effect
  const springSettings = { damping: 40, stiffness: 180, mass: 0.6 };
  const glowX = useSpring(mouseX, springSettings);
  const glowY = useSpring(mouseY, springSettings);

  useEffect(() => {
    setMounted(true);
    const updateMouse = (e: MouseEvent) => {
      // Glow circle width is 300px (offset by 150px to center on cursor)
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };

    window.addEventListener("mousemove", updateMouse);
    return () => {
      window.removeEventListener("mousemove", updateMouse);
    };
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none z-[4] filter blur-[70px] opacity-40"
      style={{
        x: glowX,
        y: glowY,
        background: "radial-gradient(circle, rgba(197, 168, 92, 0.15) 0%, rgba(232, 211, 167, 0.04) 50%, rgba(0, 0, 0, 0) 100%)",
        mixBlendMode: "screen",
      }}
    />
  );
}
