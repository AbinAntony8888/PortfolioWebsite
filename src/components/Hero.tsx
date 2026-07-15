"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Download } from "lucide-react";
import SocialLinks from "./SocialLinks";
import { Button } from "./ui/button";
import RippleButton from "./RippleButton";
import CodePanel from "./CodePanel";
import { glassCard } from "@/lib/ui";

function useParallax() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 20 });
  const springY = useSpring(y, { stiffness: 120, damping: 20 });

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(relX * 16);
    y.set(relY * 16);
  }

  function onPointerLeave() {
    x.set(0);
    y.set(0);
  }

  return { springX, springY, onPointerMove, onPointerLeave };
}

function FloatingBlob({
  className,
  x,
  y,
  duration = 8,
}: {
  className: string;
  x: MotionValue<number>;
  y: MotionValue<number>;
  duration?: number;
}) {
  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full blur-[110px] ${className}`}
      style={{ x, y }}
      animate={{ scale: [1, 1.08, 1] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export default function Hero() {
  const { springX, springY, onPointerMove, onPointerLeave } = useParallax();
  const containerRef = useRef<HTMLDivElement>(null);

  const blobX = useTransform(springX, (v) => v * -1);
  const blobY = useTransform(springY, (v) => v * -1);

  return (
    <header
      ref={containerRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative mx-auto max-w-6xl px-6 pb-8 pt-32 md:px-8"
    >
      <FloatingBlob
        className="left-1/4 top-10 h-64 w-64 bg-brand/20"
        x={blobX}
        y={blobY}
        duration={9}
      />

      <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
        <motion.div
          style={{ x: springX, y: springY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative text-center md:text-left"
        >
          <p className="mb-4 font-mono text-sm tracking-wider text-brand">
            Hi, I&apos;m
          </p>
          <h1 className="font-heading mb-4 bg-gradient-to-r from-brand via-brand-secondary to-brand bg-clip-text text-4xl font-semibold tracking-tight text-transparent md:text-6xl">
            Abin Antony
          </h1>
          <p className="mb-4 text-lg text-gray-600 dark:text-gray-300 md:text-xl">
            Full Stack Developer · Next.js · React · TypeScript
          </p>
          <p className="mx-auto mb-9 max-w-xl leading-relaxed text-gray-600 dark:text-gray-400 md:mx-0">
            I build dynamic, responsive, and user-friendly web applications
            from front end to back end &mdash; with a focus on clean code and
            modern, polished interfaces.
          </p>

          <div className="mb-9 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <RippleButton>
              <Button
                asChild
                className="gap-2 bg-gradient-to-r from-brand to-brand-secondary text-[#070B1A] shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg"
              >
                <a href="/abinantony it cv resume (2).pdf" download>
                  <Download size={18} />
                  Download Resume
                </a>
              </Button>
            </RippleButton>
            <RippleButton>
              <Button
                asChild
                variant="outline"
                className="border-black/15 bg-transparent text-gray-700 transition-colors hover:bg-black/5 dark:border-white/15 dark:text-gray-200 dark:hover:bg-white/10"
              >
                <a href="#projects">View Projects</a>
              </Button>
            </RippleButton>
          </div>

          <div className="flex justify-center md:justify-start">
            <SocialLinks />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="flex flex-col gap-5"
        >
          <CodePanel />

          <div
            className={glassCard(
              "flex items-center gap-4 border-brand/20 p-4"
            )}
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-brand/40">
              <Image
                src="/abinnewphoto.JPG"
                alt="Abin Antony"
                fill
                sizes="56px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-sm font-medium text-gray-900 dark:text-white">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available for work
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                Based remotely &middot; open to opportunities
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
