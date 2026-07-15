"use client";

import { motion } from "framer-motion";

type Segment = { text: string; className: string };

const lines: Segment[][] = [
  [
    { text: "const ", className: "text-purple-400" },
    { text: "developer", className: "text-sky-300" },
    { text: " = {", className: "text-gray-400" },
  ],
  [
    { text: "  name", className: "text-sky-300" },
    { text: ": ", className: "text-gray-500" },
    { text: '"Abin Antony"', className: "text-emerald-300" },
    { text: ",", className: "text-gray-500" },
  ],
  [
    { text: "  role", className: "text-sky-300" },
    { text: ": ", className: "text-gray-500" },
    { text: '"Full Stack Developer"', className: "text-emerald-300" },
    { text: ",", className: "text-gray-500" },
  ],
  [
    { text: "  stack", className: "text-sky-300" },
    { text: ": [", className: "text-gray-500" },
    { text: '"Next.js"', className: "text-emerald-300" },
    { text: ", ", className: "text-gray-500" },
    { text: '"React"', className: "text-emerald-300" },
    { text: ", ", className: "text-gray-500" },
    { text: '"TypeScript"', className: "text-emerald-300" },
    { text: "],", className: "text-gray-500" },
  ],
  [
    { text: "  focus", className: "text-sky-300" },
    { text: ": ", className: "text-gray-500" },
    { text: '"clean code, modern UI"', className: "text-emerald-300" },
    { text: ",", className: "text-gray-500" },
  ],
  [{ text: "};", className: "text-gray-400" }],
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.2 },
  },
};

const lineVariant = {
  hidden: { opacity: 0, x: -8 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
};

export default function CodePanel() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#0b1120] shadow-glow">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 text-xs text-gray-500">developer.ts</span>
      </div>
      <motion.pre
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-6"
      >
        {lines.map((segments, i) => (
          <motion.div key={i} variants={lineVariant}>
            {segments.map((seg, j) => (
              <span key={j} className={seg.className}>
                {seg.text}
              </span>
            ))}
            {i === lines.length - 1 && (
              <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-brand align-middle" />
            )}
          </motion.div>
        ))}
      </motion.pre>
    </div>
  );
}
