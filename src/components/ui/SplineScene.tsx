"use client";

import { Suspense, lazy } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineSceneProps {
  /** URL to the Spline scene (.splinecode file) */
  scene: string;
  /** CSS class to apply to the Spline canvas */
  className?: string;
  /** Callback fired when the scene finishes loading */
  onLoad?: (app: any) => void;
}

export function SplineScene({ scene, className, onLoad }: SplineSceneProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center bg-transparent">
          <LoadingSpinner />
        </div>
      }
    >
      <Spline scene={scene} className={className} onLoad={onLoad} />
    </Suspense>
  );
}

function LoadingSpinner() {
  return (
    <span
      className="w-10 h-10 border-[3px] border-white/20 border-t-accent rounded-full animate-spin"
      style={{
        animation: "spline-spin 0.8s linear infinite",
      }}
    />
  );
}

if (typeof document !== "undefined") {
  const styleId = "spline-scene-styles";
  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      @keyframes spline-spin {
        to { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
  }
}
