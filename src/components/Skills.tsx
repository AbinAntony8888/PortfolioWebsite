import SectionHeading from "./SectionHeading";
import { getTechColor } from "@/lib/techColors";

const skills = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Node.js",
  "TypeScript",
  "HTML",
  "CSS",
  "GitHub",
];

export default function Skills() {
  return (
    <section id="skills" className="mb-24 scroll-mt-24">
      <SectionHeading index="01" title="Skills" accent="text-sky-400" />
      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => {
          const c = getTechColor(skill);
          return (
            <span
              key={skill}
              className={`rounded-full border bg-black/[0.02] px-4 py-2 text-sm font-medium shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md dark:bg-white/[0.03] ${c.border} ${c.text} ${c.hoverBg}`}
            >
              {skill}
            </span>
          );
        })}
      </div>
    </section>
  );
}
