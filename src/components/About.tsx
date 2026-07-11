import SectionHeading from "./SectionHeading";
import { glassCard } from "@/lib/ui";

export default function About() {
  return (
    <section id="about" className="mb-24 scroll-mt-24">
      <SectionHeading index="02" title="About Me" accent="text-purple-400" />
      <div className="grid gap-6 md:grid-cols-2">
        <div
          className={glassCard(
            "border-purple-500/20 hover:border-purple-500/40 hover:shadow-purple-500/10"
          )}
        >
          <h3 className="mb-3 text-lg font-medium text-purple-400">
            Background
          </h3>
          <p className="leading-relaxed text-gray-600 dark:text-gray-400">
            Hi, I&apos;m Abin Antony, a passionate full-stack developer with
            expertise in modern web technologies. I specialize in building
            dynamic, responsive, and user-friendly applications.
          </p>
        </div>
        <div
          className={glassCard(
            "border-pink-500/20 hover:border-pink-500/40 hover:shadow-pink-500/10"
          )}
        >
          <h3 className="mb-3 text-lg font-medium text-pink-400">
            Expertise
          </h3>
          <p className="leading-relaxed text-gray-600 dark:text-gray-400">
            With a strong foundation in both front-end and back-end
            technologies, I thrive on creating seamless digital experiences
            that make a difference.
          </p>
        </div>
      </div>
    </section>
  );
}
