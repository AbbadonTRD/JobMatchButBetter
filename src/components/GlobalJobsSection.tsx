import React, { lazy, Suspense, useMemo } from "react";
import { motion } from "framer-motion";

// Lazy load the world map component
const WorldMap = lazy(() => import("@/components/ui/world-map"));

const MapLoader = () => (
  <div className="w-full aspect-[2/1] flex items-center justify-center">
    <div className="w-10 h-10 border-2 border-sky-400/30 border-t-sky-400 rounded-full animate-spin" />
  </div>
);

export default function GlobalJobsSection() {
  const mapDots = [
    {
      start: { lat: 40.7128, lng: -74.006 }, // New York
      end: { lat: 51.5074, lng: -0.1278 }, // London
    },
    {
      start: { lat: 37.7749, lng: -122.4194 }, // San Francisco
      end: { lat: 35.6762, lng: 139.6503 }, // Tokyo
    },
    {
      start: { lat: -33.8688, lng: 151.2093 }, // Sydney
      end: { lat: 1.3521, lng: 103.8198 }, // Singapore
    },
    {
      start: { lat: 52.52, lng: 13.405 }, // Berlin
      end: { lat: 48.8566, lng: 2.3522 }, // Paris
    },
    {
      start: { lat: 28.6139, lng: 77.209 }, // New Delhi
      end: { lat: 25.2048, lng: 55.2708 }, // Dubai
    },
    {
      start: { lat: -22.9068, lng: -43.1729 }, // Rio de Janeiro
      end: { lat: -15.7975, lng: -47.8919 }, // Brasília
    },
    {
      start: { lat: 34.0522, lng: -118.2437 }, // Los Angeles
      end: { lat: 31.2304, lng: 121.4737 }, // Shanghai
    },
    {
      start: { lat: 51.5074, lng: -0.1278 }, // London
      end: { lat: -1.2921, lng: 36.8219 }, // Nairobi
    },
  ];

  // Memoize mapDots to prevent re-creation on each render
  const memoizedDots = useMemo(() => mapDots, []);

  return (
    <div 
      className="flex flex-row items-center justify-center py-12 sm:py-20 min-h-[70vh] sm:min-h-screen relative w-full overflow-hidden"
      style={{ backgroundColor: '#0e0f2d' }}
    >
      <div className="max-w-7xl mx-auto w-full relative px-4">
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
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-center mb-8 sm:mb-12 z-50 relative"
        >
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 font-rational px-2"
          >
            Connect with apprenticeships
            <br />
            <span className="bg-white/10 px-3 rounded-lg inline-block mt-2 text-2xl sm:text-3xl md:text-4xl">across Switzerland</span>
          </h2>
          <p 
            className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto font-rational px-4"
          >
            Apply to apprenticeships from companies throughout Switzerland. One tap, instant connection.
          </p>
        </motion.div>
        <div className="relative z-10">
          <Suspense fallback={<MapLoader />}>
            <WorldMap dots={memoizedDots} lineColor="#38bdf8" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
