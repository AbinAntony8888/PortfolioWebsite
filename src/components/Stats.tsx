"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Coffee, Code2, FolderGit2, Layers3 } from "lucide-react";
import { glassCard } from "@/lib/ui";

const stats = [
  { label: "Projects Built", value: 4, icon: FolderGit2, suffix: "" },
  { label: "Technologies", value: 15, icon: Layers3, suffix: "+" },
  { label: "Cups of Coffee", value: 500, icon: Coffee, suffix: "+" },
  { label: "Lines of Code", value: 20000, icon: Code2, suffix: "+" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="mb-24">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={glassCard(
                "flex flex-col items-center gap-2 border-brand-secondary/20 text-center hover:border-brand-secondary/40"
              )}
            >
              <Icon size={22} className="text-brand" />
              <span className="font-heading text-2xl font-semibold text-gray-900 dark:text-white md:text-3xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-500">
                {stat.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
