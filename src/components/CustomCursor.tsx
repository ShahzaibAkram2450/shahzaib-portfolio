import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [isTouch, setIsTouch] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Springs for outer ring to follow smoothly with a beautiful lag
  const springConfig = { damping: 30, stiffness: 280, mass: 0.45 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Detect mobile touch devices safely
    const touchQuery = window.matchMedia("(pointer: coarse)");
    if (touchQuery.matches) {
      setIsTouch(true);
      return;
    }

    // Add class on document layer to hide native cursor
    document.documentElement.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      if (isHidden) {
        setIsHidden(false);
      }

      // Check if hovering over any clickable or interactive elements
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = 
          target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          target.closest("a") ||
          target.closest("button") ||
          target.closest(".cursor-pointer") ||
          target.classList.contains("cursor-pointer") ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.getAttribute("role") === "button";
        
        setIsPointer(!!isInteractive);
      }
    };

    const onMouseLeave = () => {
      setIsHidden(true);
    };

    const onMouseEnter = () => {
      setIsHidden(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [mouseX, mouseY, isHidden]);

  if (isTouch || isHidden) return null;

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-colors duration-200 hidden md:block
          ${isPointer 
            ? "border-zinc-950 bg-zinc-950/5 dark:border-emerald-400 dark:bg-emerald-400/5 shadow-[0_0_12px_rgba(52,211,153,0.15)]" 
            : "border-zinc-950/30 dark:border-emerald-400/30 bg-transparent"
          }`}
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          scale: isPointer ? 1.35 : 1,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      />

      {/* Center Dot */}
      <motion.div
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 hidden md:block transition-colors duration-200
          ${isPointer
            ? "bg-zinc-900/50 dark:bg-emerald-300/50"
            : "bg-zinc-950 dark:bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)] dark:shadow-[0_0_14px_rgba(52,211,153,0.9)]"
          }`}
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          scale: isPointer ? 0.6 : 1,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      />
    </>
  );
}
