"use client";
import { cn } from "@/lib/utils";
import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
  useVelocity,
  useAnimationControls,
} from "framer-motion";

export const DraggableCardBody = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // physics biatch
  const velocityX = useVelocity(mouseX);
  const velocityY = useVelocity(mouseY);

  const springConfig = {
    stiffness: 150,
    damping: 15,
    mass: 0.3,
  };

  const rotateX = useSpring(
    useTransform(mouseY, [-300, 300], [25, -25]),
    springConfig,
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-300, 300], [-25, 25]),
    springConfig,
  );

  const opacity = useSpring(
    useTransform(mouseX, [-300, 0, 300], [0.8, 1, 0.8]),
    springConfig,
  );

  const glareOpacity = useSpring(
    useTransform(mouseX, [-300, 0, 300], [0.2, 0, 0.2]),
    springConfig,
  );


  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } =
      cardRef.current?.getBoundingClientRect() ?? {
        width: 0,
        height: 0,
        left: 0,
        top: 0,
      };
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;
    mouseX.set(deltaX);
    mouseY.set(deltaY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      drag
      dragElastic={0.8}
      dragTransition={{ bounceStiffness: 200, bounceDamping: 15 }}
      dragMomentum={true}
      onDragStart={() => {
        document.body.style.cursor = "grabbing";
      }}
      onDrag={(event, info) => {
        // Check if dragged far left or right to vanish
        const threshold = window.innerWidth * 0.4;
        if (Math.abs(info.offset.x) > threshold) {
          // Card will vanish - could trigger a callback here if needed
        }
      }}
      onDragEnd={(event, info) => {
        document.body.style.cursor = "default";

        controls.start({
          rotateX: 0,
          rotateY: 0,
          transition: {
            type: "spring",
            ...springConfig,
          },
        });

        const currentVelocityX = velocityX.get();
        const currentVelocityY = velocityY.get();
        const cardRect = cardRef.current?.getBoundingClientRect();
        
        // Check if swiped far left or right - let it vanish
        const swipeThreshold = window.innerWidth * 0.3;
        if (Math.abs(info.offset.x) > swipeThreshold || Math.abs(currentVelocityX) > 500) {
          // Animate out
          const direction = info.offset.x > 0 ? 1 : -1;
          animate(x, direction * window.innerWidth * 1.5, {
            duration: 0.5,
            ease: "easeOut",
          });
          return;
        }

        // Bounce back to original position for vertical or small horizontal drags
        animate(x, 0, {
          type: "spring",
          stiffness: 200,
          damping: 20,
        });
        
        animate(y, 0, {
          type: "spring",
          stiffness: 200,
          damping: 20,
        });
      }}
      style={{
        x,
        y,
        rotateX,
        rotateY,
        opacity,
        willChange: "transform",
      }}
      animate={controls}
      whileHover={{ scale: 1.02 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative min-h-96 w-80 overflow-hidden rounded-md bg-neutral-100 p-6 shadow-2xl transform-3d dark:bg-neutral-900",
        className,
      )}
    >
      {children}
      <motion.div
        style={{
          opacity: glareOpacity,
        }}
        className="pointer-events-none absolute inset-0 bg-white select-none"
      />
    </motion.div>
  );
};

export const DraggableCardContainer = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div className={cn("[perspective:3000px] overflow-visible", className)}>{children}</div>
  );
};
