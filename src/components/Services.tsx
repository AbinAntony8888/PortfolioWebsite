import {
  LayoutPanelLeft,
  Monitor,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { glassCard } from "@/lib/ui";

const services: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Frontend Development",
    description:
      "Building fast, accessible interfaces with React, Next.js, and Tailwind CSS — from component libraries to full page layouts.",
    icon: Monitor,
  },
  {
    title: "Full Stack Development",
    description:
      "End-to-end feature delivery: Node.js/Express APIs, MongoDB data modeling, and the React front end that ties it together.",
    icon: Server,
  },
  {
    title: "UI Development",
    description:
      "Turning designs into polished, reusable components with consistent spacing, motion, and interaction states.",
    icon: LayoutPanelLeft,
  },
  {
    title: "Responsive Design",
    description:
      "Mobile-first layouts that hold up across breakpoints, built and tested from small screens up.",
    icon: Smartphone,
  },
];

export default function Services() {
  return (
    <section id="services" className="mb-24 scroll-mt-24">
      <SectionHeading index="04" title="Services" />
      <div className="grid gap-6 sm:grid-cols-2">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className={glassCard(
                "border-brand/20 hover:border-brand/40 hover:shadow-glow"
              )}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-brand-secondary/20">
                <Icon size={20} className="text-brand" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                {service.title}
              </h3>
              <p className="leading-relaxed text-gray-600 dark:text-gray-400">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
