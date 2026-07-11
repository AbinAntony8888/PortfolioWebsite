import { cn } from "./utils";

export function glassCard(accent?: string) {
  return cn(
    "rounded-2xl border border-black/10 bg-black/[0.02] p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03]",
    accent
  );
}
