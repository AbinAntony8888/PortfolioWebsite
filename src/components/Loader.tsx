"use client";

import { useEffect, useState, type ReactNode } from "react";

const MIN_VISIBLE_MS = 700;
const FADE_MS = 500;

export default function Loader({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    document.body.classList.add("overflow-hidden");

    const start = Date.now();
    const fontsReady =
      typeof document !== "undefined" && "fonts" in document
        ? document.fonts.ready
        : Promise.resolve();

    fontsReady.then(() => {
      const elapsed = Date.now() - start;
      const wait = Math.max(MIN_VISIBLE_MS - elapsed, 0);
      setTimeout(() => setDone(true), wait);
    });
  }, []);

  useEffect(() => {
    if (!done) return;
    document.body.classList.remove("overflow-hidden");
    const timeout = setTimeout(() => setHidden(true), FADE_MS);
    return () => clearTimeout(timeout);
  }, [done]);

  return (
    <>
      {!hidden && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-white transition-opacity duration-500 ease-out dark:bg-gray-950 ${
            done ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="relative flex h-20 w-20 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full border border-brand/40" />
            <span className="absolute inset-2 rounded-full border border-brand-secondary/40" />
            <span className="font-heading bg-gradient-to-r from-brand via-brand-secondary to-brand bg-clip-text text-xl font-semibold tracking-tight text-transparent">
              AA
            </span>
          </div>
        </div>
      )}
      {children}
    </>
  );
}
