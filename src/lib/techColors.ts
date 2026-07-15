export type TechColor = {
  text: string;
  border: string;
  hoverBg: string;
};

const techColors: Record<string, TechColor> = {
  "Next.js": {
    text: "text-sky-400",
    border: "border-sky-500/30",
    hoverBg: "hover:bg-sky-500/10",
  },
  React: {
    text: "text-cyan-400",
    border: "border-cyan-500/30",
    hoverBg: "hover:bg-cyan-500/10",
  },
  "Tailwind CSS": {
    text: "text-teal-400",
    border: "border-teal-500/30",
    hoverBg: "hover:bg-teal-500/10",
  },
  "Node.js": {
    text: "text-green-400",
    border: "border-green-500/30",
    hoverBg: "hover:bg-green-500/10",
  },
  TypeScript: {
    text: "text-indigo-400",
    border: "border-indigo-500/30",
    hoverBg: "hover:bg-indigo-500/10",
  },
  HTML: {
    text: "text-orange-400",
    border: "border-orange-500/30",
    hoverBg: "hover:bg-orange-500/10",
  },
  CSS: {
    text: "text-fuchsia-400",
    border: "border-fuchsia-500/30",
    hoverBg: "hover:bg-fuchsia-500/10",
  },
  GitHub: {
    text: "text-slate-300",
    border: "border-slate-500/30",
    hoverBg: "hover:bg-slate-500/10",
  },
  WebSocket: {
    text: "text-purple-400",
    border: "border-purple-500/30",
    hoverBg: "hover:bg-purple-500/10",
  },
  MongoDB: {
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    hoverBg: "hover:bg-emerald-500/10",
  },
  "Express": {
    text: "text-gray-300",
    border: "border-gray-500/30",
    hoverBg: "hover:bg-gray-500/10",
  },
  Git: {
    text: "text-orange-400",
    border: "border-orange-500/30",
    hoverBg: "hover:bg-orange-500/10",
  },
  "VS Code": {
    text: "text-brand",
    border: "border-brand/30",
    hoverBg: "hover:bg-brand/10",
  },
  Figma: {
    text: "text-pink-400",
    border: "border-pink-500/30",
    hoverBg: "hover:bg-pink-500/10",
  },
};

const fallback: TechColor = {
  text: "text-brand",
  border: "border-brand/30",
  hoverBg: "hover:bg-brand/10",
};

export function getTechColor(name: string): TechColor {
  return techColors[name] ?? fallback;
}
