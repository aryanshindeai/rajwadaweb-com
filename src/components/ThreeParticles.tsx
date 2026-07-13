"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeParticles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 4;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Particles Geometry
    const count = 180;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 8;     // X
      positions[i + 1] = (Math.random() - 0.5) * 8; // Y
      positions[i + 2] = (Math.random() - 0.5) * 8; // Z

      // Very subtle drift
      velocities[i] = (Math.random() - 0.5) * 0.0015;
      velocities[i + 1] = (Math.random() - 0.5) * 0.0015;
      velocities[i + 2] = (Math.random() - 0.5) * 0.0015;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Dynamic texture generation for smooth glowing circles
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, "rgba(232, 211, 167, 1)"); // Champagne Gold
      gradient.addColorStop(0.2, "rgba(197, 168, 92, 0.6)"); // Royal Gold
      gradient.addColorStop(0.6, "rgba(197, 168, 92, 0.12)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 16, 16);
    }
    const texture = new THREE.CanvasTexture(canvas);

    // Material with blending options
    const material = new THREE.PointsMaterial({
      size: 0.12,
      map: texture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Interaction vars
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Resize callback
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    // Animation tick
    let reqId: number;
    const tick = () => {
      reqId = requestAnimationFrame(tick);

      const pos = geometry.attributes.position.array as Float32Array;

      // Update positions by drift velocity
      for (let i = 0; i < count * 3; i += 3) {
        pos[i] += velocities[i];
        pos[i + 1] += velocities[i + 1];
        pos[i + 2] += velocities[i + 2];

        // Boundary bounce
        if (Math.abs(pos[i]) > 4.5) velocities[i] *= -1;
        if (Math.abs(pos[i + 1]) > 4.5) velocities[i + 1] *= -1;
        if (Math.abs(pos[i + 2]) > 4.5) velocities[i + 2] *= -1;
      }

      geometry.attributes.position.needsUpdate = true;

      // Interactive rotation (lerping towards cursor coordinates)
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      points.rotation.y += 0.0008;
      points.rotation.y += currentX * 0.005;
      points.rotation.x += currentY * 0.005;

      renderer.render(scene, camera);
    };

    tick();

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-[2] overflow-hidden opacity-60"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
