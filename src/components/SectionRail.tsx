"use client";

import { useEffect, useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";

const items = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export default function SectionRail() {
  const active = useActiveSection(items.map((i) => i.id));
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 transition-opacity duration-300 lg:flex ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          aria-label={item.label}
          className="group relative flex h-3 w-3 items-center justify-center"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
              active === item.id
                ? "scale-150 bg-brand"
                : "bg-gray-400/50 group-hover:bg-brand/70 dark:bg-gray-600/60"
            }`}
          />
          <span className="pointer-events-none absolute right-5 whitespace-nowrap rounded-md border border-black/10 bg-card px-2 py-1 text-xs text-gray-700 opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 dark:border-white/10 dark:text-gray-300">
            {item.label}
          </span>
        </a>
      ))}
    </div>
  );
}
