import React, { lazy, Suspense, useState, useEffect } from "react";
import { motion } from "framer-motion";

// Lazy load the heavy 3D globe component
const World = lazy(() => import("@/components/ui/globe").then(m => ({ default: m.World })));

const GlobeLoader = () => (
  <div className="w-full h-full flex items-center justify-center">
    <div className="w-12 h-12 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
  </div>
);

export default function GlobeDemo() {
  const globeConfig = {
    pointSize: 4,
    globeColor: "#0d0e21",
    showAtmosphere: true,
    atmosphereColor: "#6366f1",
    atmosphereAltitude: 0.1,
    emissive: "#0d0e21",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    polygonColor: "rgba(99,102,241,0.3)",
    ambientLight: "#6366f1",
    directionalLeftLight: "#ffffff",
    directionalTopLight: "#ffffff",
    pointLight: "#ffffff",
    arcTime: 1000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    initialPosition: { lat: 22.3193, lng: 114.1694 },
    autoRotate: true,
    autoRotateSpeed: 0.5,
  };
  
  const colors = ["#6366f1", "#8b5cf6", "#a855f7"];
  const sampleArcs = [
    {
      order: 1,
      startLat: 40.7128,
      startLng: -74.006,
      endLat: 51.5074,
      endLng: -0.1278,
      arcAlt: 0.3,
      color: colors[0],
    },
    {
      order: 2,
      startLat: 37.7749,
      startLng: -122.4194,
      endLat: 35.6762,
      endLng: 139.6503,
      arcAlt: 0.4,
      color: colors[1],
    },
    {
      order: 3,
      startLat: -33.8688,
      startLng: 151.2093,
      endLat: 1.3521,
      endLng: 103.8198,
      arcAlt: 0.3,
      color: colors[2],
    },
    {
      order: 4,
      startLat: 52.52,
      startLng: 13.405,
      endLat: 48.8566,
      endLng: 2.3522,
      arcAlt: 0.2,
      color: colors[0],
    },
    {
      order: 5,
      startLat: 28.6139,
      startLng: 77.209,
      endLat: 25.2048,
      endLng: 55.2708,
      arcAlt: 0.3,
      color: colors[1],
    },
  ];

  return (
    <div className="flex flex-row items-center justify-center py-20 w-full relative">
      <div className="max-w-7xl mx-auto w-full relative overflow-hidden h-[40rem] px-4">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-rational">
            Connect with opportunities
            <br />
            <span className="bg-white/10 px-3 rounded-lg inline-block">worldwide</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-rational">
            Apply to jobs from companies across the globe. One tap, instant connection.
          </p>
        </motion.div>
        <div className="absolute w-full bottom-0 inset-x-0 h-40 bg-gradient-to-b pointer-events-none select-none from-transparent to-[#0d0e21] z-40" />
        <div className="absolute w-full -bottom-20 h-72 md:h-full z-10">
          <Suspense fallback={<GlobeLoader />}>
            <World data={sampleArcs} globeConfig={globeConfig} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
