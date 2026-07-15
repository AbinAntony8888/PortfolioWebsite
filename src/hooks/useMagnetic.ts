"use client";

import { useMemo, type PointerEvent } from "react";
import { useMotionValue, useSpring } from "framer-motion";

function motionAllowed() {
  if (typeof window === "undefined") return false;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return !coarse && !reduced;
}

const STRENGTH = 0.35;
const MAX_OFFSET = 14;

export function useMagnetic() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });
  const enabled = useMemo(motionAllowed, []);

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (!enabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, relX * STRENGTH)));
    y.set(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, relY * STRENGTH)));
  }

  function onPointerLeave() {
    x.set(0);
    y.set(0);
  }

  return { x: springX, y: springY, onPointerMove, onPointerLeave };
}
