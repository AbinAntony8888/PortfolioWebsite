"use client";

import { useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";

type RippleSpot = { id: number; x: number; y: number; size: number };

export default function RippleButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [ripples, setRipples] = useState<RippleSpot[]>([]);
  const { x, y, onPointerMove, onPointerLeave } = useMagnetic();

  function onPointerDown(e: PointerEvent<HTMLSpanElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const id = Date.now();
    setRipples((current) => [
      ...current,
      {
        id,
        x: e.clientX - rect.left - size / 2,
        y: e.clientY - rect.top - size / 2,
        size,
      },
    ]);
    setTimeout(() => {
      setRipples((current) => current.filter((ripple) => ripple.id !== id));
    }, 600);
  }

  return (
    <motion.span
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ x, y }}
      className={`relative inline-flex overflow-hidden rounded-md ${className}`}
    >
      {children}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ opacity: 0.45, scale: 0 }}
            animate={{ opacity: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="pointer-events-none absolute rounded-full bg-white/70"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
          />
        ))}
      </AnimatePresence>
    </motion.span>
  );
}
