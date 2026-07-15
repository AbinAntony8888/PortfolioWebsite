"use client";

import { useEffect, useRef, useState } from "react";
import {
  Atom,
  Braces,
  Code2,
  Component,
  Database,
  Figma,
  FileType,
  GitBranch,
  Github,
  Layers,
  Palette,
  Route,
  Server,
  TerminalSquare,
  Wind,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { getTechColor } from "@/lib/techColors";
import { glassCard } from "@/lib/ui";

type Skill = { name: string; icon: LucideIcon; level: number };
type Group = { title: string; skills: Skill[] };

const groups: Group[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: Code2, level: 90 },
      { name: "CSS", icon: Palette, level: 88 },
      { name: "JavaScript", icon: Braces, level: 90 },
      { name: "TypeScript", icon: FileType, level: 85 },
      { name: "React", icon: Atom, level: 90 },
      { name: "Next.js", icon: Layers, level: 90 },
      { name: "Tailwind CSS", icon: Wind, level: 88 },
      { name: "Shadcn UI", icon: Component, level: 78 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: Server, level: 80 },
      { name: "Express", icon: Route, level: 72 },
    ],
  },
  {
    title: "Database",
    skills: [{ name: "MongoDB", icon: Database, level: 75 }],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: GitBranch, level: 85 },
      { name: "GitHub", icon: Github, level: 88 },
      { name: "VS Code", icon: TerminalSquare, level: 90 },
      { name: "Figma", icon: Figma, level: 62 },
    ],
  },
];

function SkillCard({ skill }: { skill: Skill }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const c = getTechColor(skill.name);
  const Icon = skill.icon;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={glassCard(
        `p-4 hover:-translate-y-1.5 ${c.border} hover:shadow-glow`
      )}
    >
      <div className="mb-3 flex items-center gap-2.5">
        <Icon size={18} className={c.text} />
        <span className="text-sm font-medium text-gray-900 dark:text-white">
          {skill.name}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
        <div
          className={`h-full rounded-full bg-gradient-to-r from-brand to-brand-secondary transition-all duration-700 ease-out`}
          style={{ width: visible ? `${skill.level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mb-24 scroll-mt-24">
      <SectionHeading index="01" title="Skills" />
      <div className="flex flex-col gap-8">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand-secondary">
              {group.title}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {group.skills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
