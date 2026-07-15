"use client";
import { motion } from "framer-motion";
import Skills from "./Skills";
import About from "./About";
import Projects from "./Projects";
import Services from "./Services";
import Stats from "./Stats";
import Testimonials from "./Testimonials";
import Contact from "./Contact";
import Reveal from "./Reveal";
import Loader from "./Loader";
import Navbar from "./Navbar";
import ScrollProgress from "./ScrollProgress";
import Footer from "./Footer";
import Hero from "./Hero";
import CustomCursor from "./CustomCursor";
import CommandPalette from "./CommandPalette";
import SectionRail from "./SectionRail";

const sections = [
  { key: "skills", Component: Skills, delay: 0 },
  { key: "about", Component: About, delay: 100 },
  { key: "projects", Component: Projects, delay: 150 },
  { key: "services", Component: Services, delay: 200 },
  { key: "stats", Component: Stats, delay: 250 },
  { key: "testimonials", Component: Testimonials, delay: 300 },
  { key: "contact", Component: Contact, delay: 350 },
];

const Portfolio = () => {
  return (
    <Loader>
      <motion.div
        id="top"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative min-h-screen overflow-hidden"
      >
        <CustomCursor />
        <CommandPalette />
        <SectionRail />

        <div className="grain" />

        {/* Ambient gradient glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-brand/20 blur-[120px]" />
          <div className="absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-brand-secondary/20 blur-[130px]" />
          <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-brand/15 blur-[120px]" />
        </div>

        {/* Dot grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20 dark:hidden"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0, 0, 0, 0.08) 1px, transparent 2px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 hidden opacity-20 dark:block"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 2px)",
            backgroundSize: "32px 32px",
          }}
        />

        <ScrollProgress />
        <Navbar />

        <div className="relative">
          <Hero />

          {/* Main Content */}
          <main className="mx-auto max-w-6xl px-6 pb-28 md:px-8">
            {sections.map(({ key, Component, delay }) => (
              <Reveal key={key} delay={delay}>
                <Component />
              </Reveal>
            ))}
          </main>
        </div>

        <Footer />
      </motion.div>
    </Loader>
  );
};

export default Portfolio;
