import React, { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";

// --- SVG Icon Components ---
// (Adding the brand icons here so this component is self-contained)
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M22.56 12.25C22.56 11.42 22.49 10.62 22.36 9.84H12V14.4H18.15C17.92 15.73 17.24 16.89 16.21 17.62V20.25H19.95C21.66 18.69 22.56 16.25 22.56 12.25Z"
      fill="#4285F4"
    />
    <path
      d="M12 23C15.24 23 17.95 21.84 19.95 20.25L16.21 17.62C15.1 18.33 13.69 18.75 12 18.75C9.13 18.75 6.69 16.92 5.82 14.31H2.07V16.94C3.92 20.44 7.64 23 12 23Z"
      fill="#34A853"
    />
    <path
      d="M5.82 14.31C5.59 13.62 5.45 12.86 5.45 12C5.45 11.14 5.59 10.38 5.82 9.69V7.06H2.07C1.41 8.39 1 10.14 1 12C1 13.86 1.41 15.61 2.07 16.94L5.82 14.31Z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.25C13.84 5.25 15.34 5.97 16.51 7.04L20.03 3.54C17.95 1.62 15.24 1 12 1C7.64 1 3.92 3.56 2.07 7.06L5.82 9.69C6.69 7.08 9.13 5.25 12 5.25Z"
      fill="#EA4335"
    />
  </svg>
);
const MicrosoftIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.4 11.4H1V1H11.4V11.4Z" fill="#F25022" />
    <path d="M23 11.4H12.6V1H23V11.4Z" fill="#7FBA00" />
    <path d="M11.4 23H1V12.6H11.4V23Z" fill="#00A4EF" />
    <path d="M23 23H12.6V12.6H23V23Z" fill="#FFB900" />
  </svg>
);
const AppleIcon = () => (
  <svg className="w-5 h-5 text-gray-800" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.4532 12.332C19.4712 10.028 21.0532 8.356 21.2332 8.236C20.1552 6.818 18.5152 6.304 17.6912 6.262C16.0312 6.096 14.4892 7.152 13.6652 7.152C12.8412 7.152 11.0212 6.138 9.53123 6.198C7.81123 6.28 6.22723 7.234 5.38523 8.652C3.52523 11.83 4.96523 16.4 6.78523 18.6C7.65923 19.646 8.73723 20.84 10.1272 20.81C11.4592 20.78 11.8412 19.966 13.6472 19.966C15.4532 19.966 15.7772 20.81 17.1892 20.792C18.6612 20.774 19.5352 19.646 20.4092 18.6C21.0332 17.882 21.4932 16.946 21.6732 15.932C20.1312 15.118 19.4352 13.82 19.4532 12.332Z" />
    <path d="M16.3312 4.414C15.7652 5.022 15.3452 5.854 15.1652 6.784C15.3632 6.802 16.1492 6.946 16.9352 6.47C17.5192 5.862 17.9392 4.994 18.1192 4.09C17.5532 4.072 16.8972 4.144 16.3312 4.414Z" />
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
    company: "Apple",
    location: "Zurich, CH",
    logo: <AppleIcon />,
    logoBg: "bg-white",
    title: "Mediamatician EFZ",
    tags: ["Design", "Web", "Video"],
    match: "88%",
    matchBg: "bg-yellow-100",
    matchBorder: "border-yellow-300",
    matchText: "text-yellow-700",
    description:
      "Learn to create and manage digital media. You will design websites, produce videos, and support marketing campaigns for real-world projects.",
  },
  {
    id: 2,
    company: "Microsoft",
    location: "Zurich, CH",
    logo: <MicrosoftIcon />,
    logoBg: "bg-white",
    title: "Developer Digital Business EFZ",
    tags: ["Platforms", "Systems"],
    match: "92%",
    matchBg: "bg-green-100",
    matchBorder: "border-green-300",
    matchText: "text-green-700",
    description:
      "Become an IT specialist. You'll build and maintain servers, networks, and complex IT platforms for a variety of business needs.",
  },
  {
    id: 1,
    company: "Google",
    location: "Zurich, CH",
    logo: <GoogleIcon />,
    logoBg: "bg-white",
    title: "Application. Developer EFZ",
    tags: ["Code", "Apps", "Web"],
    match: "95%",
    matchBg: "bg-green-100",
    matchBorder: "border-green-300",
    matchText: "text-green-700",
    description:
      "Learn to develop modern web and mobile applications. You will write clean code, test software, and collaborate effectively in an agile team environment.",
  },
];

const cardVariants = {
  enter: { x: 200, opacity: 0, scale: 0.8 },
  center: { zIndex: 1, x: 0, opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeInOut" as const } },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? -200 : 200,
    opacity: 0,
    scale: 0.8,
    transition: { duration: 0.3, ease: "easeInOut" as const },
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
                <div
                  className={`w-10 h-10 ${topCard.logoBg} border border-stone-200 rounded-lg flex items-center justify-center`}
                >
                  {topCard.logo}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{topCard.company}</h4>
                  <p className="text-xs text-stone-500">{topCard.location}</p>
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
