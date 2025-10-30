import React, { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";

// --- SVG Icon Components ---
const LightBulbIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-yellow-200">
    <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.166 6.166a.75.75 0 00-1.06 1.06L6.697 8.823a.75.75 0 001.06-1.06L6.166 6.166z" />
  </svg>
);
const CodeBracketIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-purple-200">
    <path
      fillRule="evenodd"
      d="M6.174 2.116c.324-.263.76-.22 1.038.08l5.533 6.64a.75.75 0 010 .928l-5.533 6.64a.75.75 0 01-1.038.08c-.277-.299-.32-.734-.099-1.06l4.98-5.977L6.075 3.176a.75.75 0 01.099-1.06zm9.652 0c.324-.263.76-.22 1.038.08l5.533 6.64a.75.75 0 010 .928l-5.533 6.64a.75.75 0 01-1.038.08c-.277-.299-.32-.734-.099-1.06l4.98-5.977-4.98-5.977a.75.75 0 01.099-1.06z"
      clipRule="evenodd"
    />
  </svg>
);
const RocketLaunchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-blue-200">
    <path
      fillRule="evenodd"
      d="M15.22 6.268a.75.75 0 01.968-.432l5.25 2.25a.75.75 0 010 1.328l-5.25 2.25a.75.75 0 01-.968-.432V6.268z"
      clipRule="evenodd"
    />
    <path
      fillRule="evenodd"
      d="M11.622 3.23a.75.75 0 01.432.968l-2.25 5.25a.75.75 0 01-1.328 0l-2.25-5.25a.75.75 0 01.432-.968L8.25 2.25l3.372.98z"
      clipRule="evenodd"
    />
    <path
      fillRule="evenodd"
      d="M11.083 11.655a.75.75 0 01.378.33l3.972 7.15a.75.75 0 01-1.26.7l-1.21-2.179a.75.75 0 00-1.34 0l-1.21 2.179a.75.75 0 01-1.26-.7l3.972-7.15a.75.75 0 01.888-.33zM4.732 6.268a.75.75 0 01.968.432v6.012a.75.75 0 01-.968.432l-5.25-2.25a.75.75 0 010-1.328l5.25-2.25z"
      clipRule="evenodd"
    />
  </svg>
);
const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
    <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-1.344-.688 15.247 15.247 0 01-1.344.688l-.022.012-.007.003h-.001ac.248.248 0 01-.065.066l-.009.008a5.25 5.25 0 01-6.57-6.57l.008-.009a.25.25 0 01.066-.065h.001l.001-.001.012-.022a15.247 15.247 0 01.688-1.344 15.247 15.247 0 01-.688-1.344l-.012-.022-.001-.001h-.001a.25.25 0 01-.065-.066l-.009-.008a5.25 5.25 0 016.57-6.57l.009.008a.249.249 0 01.065.066h.001l.001.001.022.012a15.247 15.247 0 011.344.688 15.247 15.247 0 011.344-.688l.022-.012.001-.001h.001a.25.25 0 01.065-.066l.009-.008a5.25 5.25 0 016.57 6.57l-.009.008a.25.25 0 01-.065.066h-.001l-.001.001-.022.012a15.247 15.247 0 01-.688 1.344 15.247 15.247 0 01.688 1.344l.022.012.001.001h.001a.248.248 0 01.065.066l.009.008a5.25 5.25 0 01-6.57 6.57l-.009-.008a.25.25 0 01-.065-.066h-.001z" />
  </svg>
);

const jobs = [
  {
    id: 3,
    company: "Innovate AG",
    logo: <LightBulbIcon />,
    logoBg: "bg-yellow-500",
    title: "Mediamatiker EFZ",
    tags: ["Design", "Web", "Video"],
    match: "88%",
    matchBg: "bg-yellow-100",
    matchBorder: "border-yellow-300",
    matchText: "text-yellow-700",
    description:
      "Lerne, digitale Medien zu erstellen und zu verwalten. Du wirst Websites gestalten, Videos produzieren und Marketingkampagnen unterstützen.",
  },
  {
    id: 2,
    company: "DataCorp GmbH",
    logo: <CodeBracketIcon />,
    logoBg: "bg-purple-500",
    title: "Informatiker EFZ",
    tags: ["Plattform", "Systeme"],
    match: "92%",
    matchBg: "bg-green-100",
    matchBorder: "border-green-300",
    matchText: "text-green-700",
    description:
      "Werde zum IT-Spezialisten. Du baust und unterhältst Server, Netzwerke und komplexe IT-Plattformen für unsere Kunden.",
  },
  {
    id: 1,
    company: "Tech Startup Inc.",
    logo: <RocketLaunchIcon />,
    logoBg: "bg-blue-500",
    title: "Applikationsentwickler EFZ",
    tags: ["Code", "Apps", "Web"],
    match: "95%",
    matchBg: "bg-green-100",
    matchBorder: "border-green-300",
    matchText: "text-green-700",
    description:
      "Lerne, moderne Web- und Mobile-Applikationen zu entwickeln. Du schreibst Code, testest Software und arbeitest in einem agilen Team.",
  },
];

const cardVariants = {
  enter: { x: 200, opacity: 0, scale: 0.8 },
  center: { zIndex: 1, x: 0, opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.42, 0, 0.58, 1] } },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? -200 : 200,
    opacity: 0,
    scale: 0.8,
    transition: { duration: 0.3, ease: [0.42, 0, 0.58, 1] },
  }),
};

export const SwipableJobCards = () => {
  const [activeCards, setActiveCards] = useState(jobs);
  const swipe = (direction) => {
    setActiveCards((prev) => prev.filter((_, index) => index !== prev.length - 1));
  };
  if (activeCards.length === 0) {
    setTimeout(() => setActiveCards(jobs), 1000);
  }
  const topCard = activeCards[activeCards.length - 1];
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-150, 0, 150], [-10, 0, 10]);

  return (
    <div
      className="w-full h-full bg-white pt-8 pb-4 px-4 flex flex-col justify-between"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="relative flex-grow flex items-center justify-center">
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
                  swipe(-1);
                } else if (swipePower > 1000) {
                  swipe(1);
                }
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 ${topCard.logoBg} rounded-lg flex items-center justify-center`}>
                  {topCard.logo}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{topCard.company}</h4>
                  <p className="text-xs text-stone-500">Zürich, CH</p>
                </div>
              </div>
              <p className="text-lg font-bold mb-2">{topCard.title}</p>
              <div className="flex gap-2 mb-2">
                {topCard.tags.map((tag) => (
                  <span key={tag} className="bg-stone-200 text-stone-800 text-xs font-semibold px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-xs text-stone-600 leading-relaxed my-3">{topCard.description}</p>
              <div className="w-full text-center mt-auto bg-green-100 border-2 border-green-300 py-2 rounded-lg">
                <p className={`text-xl font-bold ${topCard.matchText}`}>{topCard.match}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="flex justify-around items-center pt-4 flex-shrink-0">
        <button
          onClick={() => swipe(-1)}
          className="w-16 h-16 bg-white border-2 border-stone-300 text-red-500 rounded-full flex items-center justify-center text-3xl font-bold hover:bg-red-50 transition active:scale-90"
        >
          ✕
        </button>
        <button
          onClick={() => swipe(1)}
          className="w-16 h-16 bg-green-500 border-2 border-green-600 text-white rounded-full flex items-center justify-center transition active:scale-90 hover:bg-green-600"
        >
          <HeartIcon />
        </button>
      </div>
    </div>
  );
};
