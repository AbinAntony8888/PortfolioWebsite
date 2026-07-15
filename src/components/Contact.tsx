"use client";

import { useState } from "react";
import {
  Send,
  Loader2,
  CheckCircle2,
  XCircle,
  Mail,
  Github,
  Linkedin,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { Button } from "./ui/button";
import RippleButton from "./RippleButton";
import { glassCard } from "@/lib/ui";

type Status = "idle" | "loading" | "success" | "error";

const DiscordGlyph = () => (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 640 512"
    className="shrink-0"
  >
    <path
      fill="currentColor"
      d="M524.531,69.836a1.5,1.5,0,0,0-.764-.7A485.065,485.065,0,0,0,404.081,32.03a1.816,1.816,0,0,0-1.923.91,337.461,337.461,0,0,0-14.9,30.6,447.848,447.848,0,0,0-134.426,0,309.541,309.541,0,0,0-15.135-30.6,1.89,1.89,0,0,0-1.924-.91A483.689,483.689,0,0,0,116.085,69.137a1.712,1.712,0,0,0-.788.676C39.068,183.651,18.186,294.69,28.43,404.354a2.016,2.016,0,0,0,.765,1.375A487.666,487.666,0,0,0,176.02,479.918a1.9,1.9,0,0,0,2.063-.676A348.2,348.2,0,0,0,208.12,430.4a1.86,1.86,0,0,0-1.019-2.588,321.173,321.173,0,0,1-45.868-21.853,1.885,1.885,0,0,1-.185-3.126c3.082-2.309,6.166-4.711,9.109-7.137a1.819,1.819,0,0,1,1.9-.256c96.229,43.917,200.41,43.917,295.5,0a1.812,1.812,0,0,1,1.924.233c2.944,2.426,6.027,4.851,9.132,7.16a1.884,1.884,0,0,1-.162,3.126,301.407,301.407,0,0,1-45.89,21.83,1.875,1.875,0,0,0-1,2.611,391.055,391.055,0,0,0,30.014,48.815,1.864,1.864,0,0,0,2.063.7A486.048,486.048,0,0,0,610.7,405.729a1.882,1.882,0,0,0,.765-1.352C623.729,277.594,590.933,167.465,524.531,69.836ZM222.491,337.58c-28.972,0-52.844-26.587-52.844-59.239S193.056,219.1,222.491,219.1c29.665,0,53.306,26.82,52.843,59.239C275.334,310.993,251.924,337.58,222.491,337.58Zm195.38,0c-28.971,0-52.843-26.587-52.843-59.239S388.437,219.1,417.871,219.1c29.667,0,53.307,26.82,52.844,59.239C470.715,310.993,447.538,337.58,417.871,337.58Z"
    ></path>
  </svg>
);

const contactInfo = [
  {
    label: "Email",
    value: "abinantony8888@gmail.com",
    href: "mailto:abinantony8888@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "AbinAntony8888",
    href: "https://github.com/AbinAntony8888",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "abin-antony",
    href: "https://www.linkedin.com/in/abin-antony-a3b90a292/",
    icon: Linkedin,
  },
  {
    label: "Discord",
    value: "Join server",
    href: "https://discord.gg/tcA8aTKq",
    icon: DiscordGlyph,
  },
];

const inputClass =
  "w-full rounded-lg border border-black/15 bg-black/[0.03] px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-colors focus:border-brand/50 focus:bg-black/[0.05] dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-gray-500 dark:focus:bg-white/[0.05]";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="mb-24 scroll-mt-24">
      <SectionHeading index="06" title="Get In Touch" />
      <div className="grid gap-6 md:grid-cols-[260px_1fr]">
        <div className={glassCard("border-brand/20 flex flex-col gap-4")}>
          <p className="leading-relaxed text-gray-600 dark:text-gray-400">
            Have a project in mind or just want to say hello?
          </p>
          {contactInfo.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="flex items-center gap-3 text-sm text-gray-600 transition-colors hover:text-brand dark:text-gray-400"
              >
                <Icon size={16} className="shrink-0 text-brand" />
                <span className="truncate">{item.value}</span>
              </a>
            );
          })}
        </div>

        <div className={glassCard("border-brand/20 md:p-8")}>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm text-gray-700 dark:text-gray-300">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="mobile" className="mb-1.5 block text-sm text-gray-700 dark:text-gray-300">
              Mobile No.
            </label>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              required
              placeholder="Your phone number"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="subject" className="mb-1.5 block text-sm text-gray-700 dark:text-gray-300">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="What's this about?"
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="message" className="mb-1.5 block text-sm text-gray-700 dark:text-gray-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell me more..."
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="flex items-center gap-4 md:col-span-2">
            <RippleButton>
              <Button
                type="submit"
                disabled={status === "loading"}
                className="gap-2 bg-gradient-to-r from-brand to-brand-secondary text-[#070B1A] shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg disabled:pointer-events-none disabled:opacity-60"
              >
                {status === "loading" ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
                {status === "loading" ? "Sending..." : "Send Message"}
              </Button>
            </RippleButton>

            {status === "success" && (
              <span className="flex items-center gap-1.5 text-sm text-emerald-400">
                <CheckCircle2 size={16} />
                Message sent successfully!
              </span>
            )}

            {status === "error" && (
              <span className="flex items-center gap-1.5 text-sm text-red-400">
                <XCircle size={16} />
                {errorMessage}
              </span>
            )}
          </div>
        </form>
        </div>
      </div>
    </section>
  );
}
