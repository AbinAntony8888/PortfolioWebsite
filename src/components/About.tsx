import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="mb-24">
      <SectionHeading index="02" title="About Me" accent="text-purple-400" />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-purple-500/20 bg-white/[0.03] p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-purple-500/10">
          <h3 className="mb-3 text-lg font-medium text-purple-400">
            Background
          </h3>
          <p className="leading-relaxed text-gray-400">
            Hi, I&apos;m Abin Antony, a passionate full-stack developer with
            expertise in modern web technologies. I specialize in building
            dynamic, responsive, and user-friendly applications.
          </p>
        </div>
        <div className="rounded-2xl border border-pink-500/20 bg-white/[0.03] p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/40 hover:shadow-pink-500/10">
          <h3 className="mb-3 text-lg font-medium text-pink-400">
            Expertise
          </h3>
          <p className="leading-relaxed text-gray-400">
            With a strong foundation in both front-end and back-end
            technologies, I thrive on creating seamless digital experiences
            that make a difference.
          </p>
        </div>
      </div>
    </section>
  );
}
