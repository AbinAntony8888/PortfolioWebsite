import { cn } from "./utils";

export function glassCard(accent?: string) {
  return cn(
    "rounded-[20px] border border-black/10 bg-card/95 p-6 shadow-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-glow dark:border-white/10 dark:bg-card/60 dark:shadow-lg",
    accent
  );
}
