import React, { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";

const jobs = [
  {
    id: 3,
    company: "Innovate Inc.",
    logo: "💡",
    logoBg: "bg-yellow-500",
    title: "Product Designer",
    tags: ["UI/UX", "Figma"],
    match: "88%",
    matchBg: "bg-yellow-100",
    matchBorder: "border-yellow-300",
    matchText: "text-yellow-700",
  },
  {
    id: 2,
    company: "DataCorp",
    logo: "📊",
    logoBg: "bg-purple-500",
    title: "Data Scientist",
    tags: ["Python", "SQL"],
    match: "92%",
    matchBg: "bg-green-100",
    matchBorder: "border-green-300",
    matchText: "text-green-700",
  },
  {
    id: 1,
    company: "Tech Startup Inc.",
    logo: "🚀",
    logoBg: "bg-blue-500",
    title: "Senior Frontend Developer",
    tags: ["React", "TypeScript"],
    match: "95%",
    matchBg: "bg-green-100",
    matchBorder: "border-green-300",
    matchText: "text-green-700",
  },
];

const cardVariants = {
  enter: {
    x: 200,
    opacity: 0,
    scale: 0.8,
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: [0.42, 0, 0.58, 1] as any }
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? -200 : 200,
    opacity: 0,
    scale: 0.8,
    transition: { duration: 0.3, ease: [0.42, 0, 0.58, 1] as any }
  }),
};

export const SwipableJobCards = () => {
  const [activeCards, setActiveCards] = useState(jobs);

  const swipe = (direction: number) => {
    setActiveCards((prev) => prev.filter((_, index) => index !== prev.length - 1));
  };

  // Reset cards if the stack is empty
  if (activeCards.length === 0) {
     setTimeout(() => setActiveCards(jobs), 1000);
  }

  const topCard = activeCards[activeCards.length - 1];
  
  // Create motion values for real-time tilting on drag
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-150, 0, 150], [-10, 0, 10]);

  return (
    <div className="w-full h-full bg-white p-4 flex flex-col justify-between">
      <div className="relative flex-grow flex items-center justify-center">
        {/* Render background cards */}
        {activeCards.slice(0, -1).map((job, index) => (
          <motion.div
            key={job.id}
            className="absolute w-full h-full bg-white border-2 border-stone-200 rounded-2xl p-4 flex flex-col"
            style={{
              transform: `scale(${1 - (activeCards.length - 2 - index) * 0.05}) translateY(${(activeCards.length - 2 - index) * -10}px)`,
              zIndex: index,
            }}
          />
        ))}

        {/* AnimatePresence handles the exit animation */}
        <AnimatePresence>
          {topCard && (
            <motion.div
              key={topCard.id}
              className="absolute w-full h-full bg-white border-2 border-stone-300 rounded-2xl p-4 flex flex-col cursor-grab"
              style={{ x, rotate, zIndex: activeCards.length }}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag="x"
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipePower = Math.abs(offset.x) * velocity.x;
                if (swipePower < -1000) {
                  swipe(-1); // Swipe left
                } else if (swipePower > 1000) {
                  swipe(1); // Swipe right
                }
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 ${topCard.logoBg} rounded-lg flex items-center justify-center text-xl`}>{topCard.logo}</div>
                <div>
                  <h4 className="font-bold text-sm">{topCard.company}</h4>
                  <p className="text-xs text-stone-500">San Francisco, CA</p>
                </div>
              </div>
              <p className="text-lg font-bold mb-2">{topCard.title}</p>
              <div className="flex gap-2 mb-auto">
                {topCard.tags.map(tag => (
                   <span key={tag} className="bg-stone-200 text-stone-800 text-xs font-semibold px-2 py-1 rounded">{tag}</span>
                ))}
              </div>
              <div className={`w-full text-center ${topCard.matchBg} border-2 ${topCard.matchBorder} py-2 rounded-lg`}>
                <p className={`text-xl font-bold ${topCard.matchText}`}>{topCard.match} Match</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-around items-center pt-4 flex-shrink-0">
        <button onClick={() => swipe(-1)} className="w-16 h-16 bg-white border-2 border-stone-300 text-red-500 rounded-full flex items-center justify-center text-3xl font-bold hover:bg-red-50 transition active:scale-90">✕</button>
        <button onClick={() => swipe(1)} className="w-16 h-16 bg-green-500 border-2 border-green-600 text-white rounded-full flex items-center justify-center text-3xl font-bold hover:bg-green-600 transition active:scale-90">♥</button>
      </div>
    </div>
  );
};
