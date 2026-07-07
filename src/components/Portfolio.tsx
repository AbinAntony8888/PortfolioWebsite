"use client";
import Image from "next/image";
import Experience from "./Experience";
import Cv from "./Cv";
import About from "./About";
import Skills from "./Skills";
import SocialLinks from "./SocialLinks";
import Contact from "./Contact";
import Reveal from "./Reveal";

const Portfolio = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-950 text-white">
      {/* Ambient gradient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-sky-600/20 blur-[120px]" />
        <div className="absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-purple-600/20 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-pink-600/15 blur-[120px]" />
      </div>

      {/* Dot grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 2px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative">
        {/* Header Section */}
        <header className="mx-auto max-w-5xl px-6 pb-8 pt-20 text-center md:px-8">
          <Reveal>
            <div className="relative mx-auto mb-7 h-28 w-28 overflow-hidden rounded-full border-2 border-sky-500/30 shadow-[0_0_40px_-8px_rgba(56,189,248,0.4)] md:h-36 md:w-36">
              <Image
                src="/abinnewphoto.JPG"
                alt="Abin Antony"
                fill
                sizes="(max-width: 768px) 112px, 144px"
                className="object-cover"
                priority
              />
            </div>
            <h1 className="mb-3 bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400 bg-clip-text text-4xl font-semibold tracking-tight text-transparent md:text-5xl">
              Abin Antony
            </h1>
            <p className="mb-9 text-lg text-gray-400 md:text-xl">
              Full Stack Developer
            </p>
            <SocialLinks />
          </Reveal>
        </header>

        {/* Main Content */}
        <main className="mx-auto max-w-5xl px-6 pb-28 md:px-8">
          <Reveal>
            <Skills />
          </Reveal>
          <Reveal delay={100}>
            <About />
          </Reveal>
          <Reveal delay={150}>
            <Experience />
          </Reveal>
          <Reveal delay={200}>
            <Contact />
          </Reveal>
          <Reveal delay={250}>
            <Cv />
          </Reveal>
        </main>
      </div>
    </div>
  );
};

export default Portfolio;
