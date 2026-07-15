"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Button } from "./ui/button";
import RippleButton from "./RippleButton";
import { useActiveSection } from "@/hooks/useActiveSection";
import { OPEN_COMMAND_PALETTE_EVENT } from "./CommandPalette";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

const sectionIds = links
  .filter((link) => link.href !== "#top")
  .map((link) => link.href.slice(1));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", menuOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [menuOpen]);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-black/10 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-background/80"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
        <a
          href="#top"
          className="font-heading bg-gradient-to-r from-brand via-brand-secondary to-brand bg-clip-text text-sm font-semibold tracking-tight text-transparent"
        >
          Abin Antony
        </a>

        <div className="hidden items-center gap-6 sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-gray-900 dark:hover:text-white ${
                active === link.href.slice(1) ||
                (link.href === "#top" && active === "")
                  ? "text-gray-900 dark:text-white"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              {link.label}
            </a>
          ))}
          <RippleButton>
            <Button
              asChild
              size="sm"
              className="gap-1.5 bg-gradient-to-r from-brand to-brand-secondary text-[#070B1A] shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg"
            >
              <a href="/abinantony it cv resume (2).pdf" download>
                <Download size={14} />
                Resume
              </a>
            </Button>
          </RippleButton>
          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE_EVENT))
            }
            aria-label="Open command palette"
            className="flex items-center gap-1 rounded-full border border-black/10 px-2.5 py-1.5 text-xs text-gray-500 transition-colors hover:bg-black/5 dark:border-white/10 dark:text-gray-400 dark:hover:bg-white/10"
          >
            <Command size={12} />
            K
          </button>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 sm:hidden">
          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE_EVENT))
            }
            aria-label="Open command palette"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-gray-600 dark:border-white/10 dark:text-gray-300"
          >
            <Command size={16} />
          </button>
          <ThemeToggle />
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-gray-600 dark:border-white/10 dark:text-gray-300"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-black/10 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-background/95 sm:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-black/5 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/abinantony it cv resume (2).pdf"
                download
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-brand to-brand-secondary px-3 py-2.5 text-sm font-medium text-[#070B1A]"
              >
                <Download size={14} />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
