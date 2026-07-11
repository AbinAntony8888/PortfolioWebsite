"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2, XCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { Button } from "./ui/button";
import { glassCard } from "@/lib/ui";

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full rounded-lg border border-black/10 bg-black/[0.02] px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-colors focus:border-sky-500/50 focus:bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-gray-500 dark:focus:bg-white/[0.05]";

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
      <SectionHeading index="04" title="Get In Touch" accent="text-sky-400" />
      <div className={glassCard("border-sky-500/20 md:p-8")}>
        <p className="mb-6 leading-relaxed text-gray-600 dark:text-gray-400">
          Have a project in mind or just want to say hello? Fill out the form
          below and I&apos;ll get back to you as soon as possible.
        </p>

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
            <Button
              type="submit"
              disabled={status === "loading"}
              className="gap-2 bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-600/30 disabled:pointer-events-none disabled:opacity-60"
            >
              {status === "loading" ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Send size={18} />
              )}
              {status === "loading" ? "Sending..." : "Send Message"}
            </Button>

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
    </section>
  );
}
