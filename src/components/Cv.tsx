import { Download } from "lucide-react";
import { Button } from "./ui/button";

export default function Cv() {
  return (
    <section className="flex justify-center border-t border-black/10 pt-12 dark:border-white/10">
      <Button
        asChild
        size="lg"
        className="gap-2 bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-600/30"
      >
        <a href="/abinantony it cv resume (2).pdf" download>
          <Download size={18} />
          Download CV
        </a>
      </Button>
    </section>
  );
}
