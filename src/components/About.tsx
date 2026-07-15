import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { glassCard } from "@/lib/ui";

const facts = [
  { label: "Role", value: "Full Stack Developer" },
  { label: "Focus", value: "Next.js, React & TypeScript" },
  { label: "Approach", value: "Clean code, modern UI" },
];

export default function About() {
  return (
    <section id="about" className="mb-24 scroll-mt-24">
      <SectionHeading index="02" title="About Me" />
      <div className="grid gap-6 md:grid-cols-[minmax(0,220px)_1fr] md:items-start">
        <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-[20px] border border-brand/20 shadow-glow md:mx-0 md:h-full md:min-h-[220px] md:w-full">
          <Image
            src="/abinnewphoto.JPG"
            alt="Abin Antony"
            fill
            sizes="(max-width: 768px) 192px, 220px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div className={glassCard("border-brand/20 hover:border-brand/40")}>
            <h3 className="mb-3 text-lg font-medium text-brand">Background</h3>
            <p className="leading-relaxed text-gray-600 dark:text-gray-400">
              Hi, I&apos;m Abin Antony, a passionate full-stack developer with
              expertise in modern web technologies. I specialize in building
              dynamic, responsive, and user-friendly applications, with a
              strong foundation in both front-end and back-end technologies.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className={glassCard(
                  "border-brand-secondary/20 p-4 text-center hover:border-brand-secondary/40"
                )}
              >
                <p className="mb-1 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-500">
                  {fact.label}
                </p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
