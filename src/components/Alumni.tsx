import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const alumni = [
  {
    name: "Mary Wanjiru",
    role: "Lawyer & Public Policy Advocate",
    quote:
      "ACGSS, Eldoret didn't just teach me to study — it taught me to lead with conviction and serve with compassion.",
  },
  {
    name: "Dr. Faith Cherono",
    role: "Medical Doctor",
    quote:
      "The values I learned here — discipline, faith, excellence — carried me through medical school and into every patient encounter.",
  },
  {
    name: "Eng. Abigail Kiplagat",
    role: "Civil Engineer",
    quote:
      "Carmel taught me that no height is too high. I carry the motto 'Seeking the Heights' into every project I lead.",
  },
];

export const Alumni = () => {
  const [i, setI] = useState(0);
  const ref = useReveal<HTMLDivElement>();

  const next = useCallback(() => setI((c) => (c + 1) % alumni.length), []);
  const prev = useCallback(() => setI((c) => (c - 1 + alumni.length) % alumni.length), []);

  useEffect(() => {
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [next]);

  const a = alumni[i];

  return (
    <section id="alumni" className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--accent))_0%,transparent_40%),radial-gradient(circle_at_80%_80%,hsl(var(--accent))_0%,transparent_40%)]" />
      <div ref={ref} className="container reveal relative">
        <div className="max-w-2xl mb-14">
          <span className="text-base font-semibold tracking-widest uppercase text-accent">Alumni</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight">
            Carmelite women, leading the world.
          </h2>
        </div>

        <div className="max-w-4xl">
          <Quote size={48} className="text-accent mb-4" />
          <p className="font-display text-2xl md:text-3xl leading-relaxed italic min-h-[120px] transition-opacity duration-500">
            "{a.quote}"
          </p>
          <div className="mt-8">
            <p className="font-display text-xl font-semibold">{a.name}</p>
            <p className="text-primary-foreground/70 text-sm">{a.role}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button onClick={prev} className="w-11 h-11 rounded-full border border-white/20 hover:bg-white hover:text-primary transition-all inline-flex items-center justify-center" aria-label="Previous"><ChevronLeft size={18} /></button>
            <button onClick={next} className="w-11 h-11 rounded-full border border-white/20 hover:bg-white hover:text-primary transition-all inline-flex items-center justify-center" aria-label="Next"><ChevronRight size={18} /></button>
            <a
              href="/alumni-association"
              className="inline-flex items-center px-6 py-3 rounded-full bg-accent text-accent-foreground font-medium hover:shadow-elegant transition-all"
            >
              Join Alumni Association
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
