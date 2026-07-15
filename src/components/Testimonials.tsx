import { MessageSquareQuote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { glassCard } from "@/lib/ui";

type Testimonial = { name: string; role: string; quote: string };

const testimonials: Testimonial[] = [];

export default function Testimonials() {
  return (
    <section className="mb-24">
      <SectionHeading index="05" title="Testimonials" />
      {testimonials.length === 0 ? (
        <div
          className={glassCard(
            "flex flex-col items-center gap-3 border-brand/20 py-12 text-center"
          )}
        >
          <MessageSquareQuote size={28} className="text-brand" />
          <p className="text-gray-600 dark:text-gray-400">
            Testimonials coming soon &mdash; check back after a few client
            projects wrap up.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {testimonials.map((t) => (
            <div key={t.name} className={glassCard("border-brand/20")}>
              <p className="mb-4 leading-relaxed text-gray-600 dark:text-gray-400">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {t.name}
              </p>
              <p className="text-xs text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
