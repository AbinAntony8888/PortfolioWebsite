import { Github } from "lucide-react";
import { Button } from "./ui/button";
import SectionHeading from "./SectionHeading";
import { getTechColor } from "@/lib/techColors";
import { glassCard } from "@/lib/ui";

const projects = [
  {
    title: "A Simple Task Management App",
    description:
      "A full-stack to-do app built with React, Node.js, and Next.js. It supports task management features and demonstrates CRUD operations.",
    tags: ["React", "Node.js", "Next.js"],
    href: "https://github.com/AbinAntony8888/to-do-app",
    accent: "hover:border-sky-500/40",
    iconColor: "text-sky-400",
  },
  {
    title: "Real-Time Chat Interface",
    description:
      "A responsive and interactive chat application frontend built with Next.js. This project demonstrates a modern UI/UX design, seamless real-time messaging features, and integration with WebSocket and RESTful APIs for smooth user interactions.",
    tags: ["Next.js", "Tailwind CSS", "WebSocket"],
    href: "https://github.com/AbinAntony8888/nextjs-chat-app",
    accent: "hover:border-purple-500/40",
    iconColor: "text-purple-400",
  },
  {
    title: "Real-Time Messaging System",
    description:
      "A backend project for a real-time chat application using Node.js and WebSocket. It showcases robust API integration and database handling.",
    tags: ["Node.js", "WebSocket", "MongoDB"],
    href: "https://github.com/AbinAntony8888/chatappBackendnode",
    accent: "hover:border-pink-500/40",
    iconColor: "text-pink-400",
  },
  {
    title: "Personal Developer Portfolio",
    description:
      "A sleek and responsive portfolio website showcasing my skills, projects, and professional experience. Built with Next.js and styled with Tailwind CSS, it highlights dynamic animations, modern design patterns, and mobile-first responsiveness.",
    tags: ["Next.js", "Tailwind CSS", "React"],
    href: "https://github.com/AbinAntony8888/PortfolioWebsite",
    accent: "hover:border-teal-500/40",
    iconColor: "text-teal-400",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="mb-24 scroll-mt-24">
      <SectionHeading index="03" title="Experience" accent="text-pink-400" />
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className={glassCard(`group ${project.accent}`)}
          >
            <h4 className={`mb-3 text-lg font-semibold ${project.iconColor}`}>
              {project.title}
            </h4>
            <p className="mb-4 leading-relaxed text-gray-600 dark:text-gray-400">
              {project.description}
            </p>
            <div className="mb-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => {
                const c = getTechColor(tag);
                return (
                  <span
                    key={tag}
                    className={`rounded-full border bg-black/[0.02] px-3 py-1 text-xs font-medium dark:bg-white/[0.03] ${c.border} ${c.text}`}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="border-black/15 bg-transparent transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
            >
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                <Github size={16} className={project.iconColor} />
                View on GitHub
              </a>
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
