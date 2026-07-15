"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Moon,
  Search,
  Sun,
} from "lucide-react";

export const OPEN_COMMAND_PALETTE_EVENT = "open-command-palette";

type Command = {
  id: string;
  label: string;
  group: string;
  icon: typeof Search;
  action: () => void;
};

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function toggleTheme() {
  const next = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", next);
  localStorage.setItem("theme", next ? "dark" : "light");
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const [isDark, setIsDark] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setIsDark(document.documentElement.classList.contains("dark"));
  }, [open]);

  const commands: Command[] = useMemo(
    () => [
      { id: "home", label: "Go to Home", group: "Navigate", icon: ArrowRight, action: () => goTo("top") },
      { id: "about", label: "Go to About", group: "Navigate", icon: ArrowRight, action: () => goTo("about") },
      { id: "skills", label: "Go to Skills", group: "Navigate", icon: ArrowRight, action: () => goTo("skills") },
      { id: "projects", label: "Go to Projects", group: "Navigate", icon: ArrowRight, action: () => goTo("projects") },
      { id: "services", label: "Go to Services", group: "Navigate", icon: ArrowRight, action: () => goTo("services") },
      { id: "contact", label: "Go to Contact", group: "Navigate", icon: ArrowRight, action: () => goTo("contact") },
      {
        id: "resume",
        label: "Download Résumé",
        group: "Actions",
        icon: Download,
        action: () => {
          const a = document.createElement("a");
          a.href = "/abinantony it cv resume (2).pdf";
          a.download = "";
          a.click();
        },
      },
      {
        id: "github",
        label: "Open GitHub",
        group: "Actions",
        icon: Github,
        action: () => window.open("https://github.com/AbinAntony8888", "_blank", "noopener,noreferrer"),
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        group: "Actions",
        icon: Linkedin,
        action: () =>
          window.open(
            "https://www.linkedin.com/in/abin-antony-a3b90a292/",
            "_blank",
            "noopener,noreferrer"
          ),
      },
      {
        id: "theme",
        label: "Toggle Light / Dark Theme",
        group: "Actions",
        icon: isDark ? Sun : Moon,
        action: () => {
          toggleTheme();
          setIsDark((v) => !v);
        },
      },
    ],
    [isDark]
  );

  const filtered = useMemo(
    () =>
      commands.filter((c) =>
        c.label.toLowerCase().includes(query.toLowerCase())
      ),
    [commands, query]
  );

  useEffect(() => setHighlighted(0), [query, open]);

  useEffect(() => {
    function onKeydown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      if (!open) return;
      if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlighted((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlighted((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const cmd = filtered[highlighted];
        if (cmd) {
          cmd.action();
          setOpen(false);
        }
      }
    }
    window.addEventListener("keydown", onKeydown);
    return () => window.removeEventListener("keydown", onKeydown);
  }, [open, filtered, highlighted]);

  useEffect(() => {
    function onOpenEvent() {
      setOpen(true);
    }
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      document.body.classList.add("overflow-hidden");
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-[20px] border border-black/10 bg-card shadow-glow-lg dark:border-white/10"
          >
            <div className="flex items-center gap-3 border-b border-black/10 px-4 py-3 dark:border-white/10">
              <Search size={16} className="shrink-0 text-gray-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400 dark:text-white"
              />
              <kbd className="hidden shrink-0 rounded border border-black/10 px-1.5 py-0.5 text-[10px] text-gray-400 dark:border-white/10 sm:block">
                Esc
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-gray-500">
                  No matching commands.
                </p>
              )}
              {filtered.map((cmd, index) => {
                const showGroup = cmd.group !== lastGroup;
                lastGroup = cmd.group;
                const Icon = cmd.icon;
                return (
                  <div key={cmd.id}>
                    {showGroup && (
                      <p className="px-3 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wider text-gray-500">
                        {cmd.group}
                      </p>
                    )}
                    <button
                      onClick={() => {
                        cmd.action();
                        setOpen(false);
                      }}
                      onMouseEnter={() => setHighlighted(index)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        index === highlighted
                          ? "bg-brand/10 text-gray-900 dark:text-white"
                          : "text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      <Icon size={15} className="shrink-0 text-brand" />
                      {cmd.label}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
