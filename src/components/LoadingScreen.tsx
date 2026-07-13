"use client";

import React, { useEffect, useState } from "react";
import { gsap } from "gsap";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const target = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        // Smooth slide out or fade out
        gsap.to(".preloader-container", {
          opacity: 0,
          y: -100,
          duration: 1.2,
          ease: "power4.inOut",
          onComplete: () => {
            setVisible(false);
            onComplete();
          }
        });
      }
    });

    // Animate progress bar scaling and counter value simultaneously
    tl.to(target, {
      val: 100,
      duration: 3.0,
      ease: "power3.out",
      onUpdate: () => {
        setCount(Math.floor(target.val));
      }
    }, 0);

    tl.to(".preloader-progress-bar", {
      scaleX: 1,
      duration: 3.0,
      ease: "power3.out"
    }, 0);

    // Initial character reveal
    gsap.fromTo(
      ".preloader-text-char",
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, stagger: 0.08, ease: "power4.out" }
    );
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="preloader-container fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-primary select-none overflow-hidden">
      {/* Background glowing gold gradient overlay */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none animate-pulse-glow" />

      <div className="relative flex flex-col items-center justify-center text-center px-4">
        {/* Brand Reveal */}
        <div className="overflow-hidden mb-6">
          <h1 className="text-4xl md:text-6xl font-display font-light tracking-[0.25em] text-text-white uppercase flex flex-wrap items-center justify-center">
            {"RAJWADA PALACE".split("").map((char, index) => (
              <span
                key={index}
                className="preloader-text-char inline-block"
                style={{ marginRight: char === " " ? "0.6em" : "0.02em" }}
              >
                {char}
              </span>
            ))}
          </h1>
        </div>

        {/* Custom Progress Bar */}
        <div className="h-[1px] w-56 bg-white/10 relative overflow-hidden mb-8">
          <div className="absolute left-0 top-0 h-full bg-accent w-full origin-left scale-x-0 preloader-progress-bar" />
        </div>

        {/* Counter Display */}
        <div className="font-display text-8xl md:text-9xl font-light tracking-tighter text-white select-none relative flex items-baseline">
          <span className="opacity-10 absolute -left-12 -top-4 text-xs font-semibold tracking-[0.2em] uppercase rotate-90 text-accent">
            ROYAL
          </span>
          <span>{count.toString().padStart(3, "0")}</span>
          <span className="text-xl font-medium ml-1 text-accent">%</span>
        </div>
        
        <div className="text-[10px] uppercase tracking-[0.45em] text-grey mt-8 font-sans animate-pulse">
          Experience Royal Comfort • Stay in the Heart of Chandrapur
        </div>
      </div>
    </div>
  );
}
