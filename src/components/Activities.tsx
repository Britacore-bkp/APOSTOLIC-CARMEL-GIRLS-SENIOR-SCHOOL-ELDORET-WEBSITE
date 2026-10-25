import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useReveal } from "@/hooks/useReveal";
import sports from "@/assets/activity-sports.jpg";
import drama from "@/assets/event-cultural.jpg";
import performingArts from "@/assets/performingarts.jpg";
import agriculture1 from "@/assets/activity-agriculture.jpeg";
import agriculture from "@/assets/activity-agriculture.jpg";

const activities = [
  {
    img: agriculture1,
    title: "Agriculture",
    category: "Learning Beyond the Classroom",
    desc: "From the classroom to the farm, our girls learn discipline, care, and responsibility through real hands-on work.",
  },
  {
    img: drama,
    title: "Drama Festival",
    category: "Arts & Culture",
    desc: "Lights, costumes, and raw talent; our girls take the stage and bring every story to life.",
  },
  {
    img: sports,
    title: "Sports",
    category: "Athletics",
    desc: "Hockey, netball, volleyball, athletics, swimming and more.",
  },
  {
    img: agriculture,
    title: "Agricultural Projects & Eco-Friendliness",
    category: "Environment",
    desc: "Hands-on farming, sustainability projects, and stewardship of the school environment.",
  },
  {
    img: performingArts,
    title: "Performing Arts",
    category: "Arts & Culture",
    desc: "Through music, dance, and drama, our girls celebrate culture, express their creativity, and build confidence on stage.",
  },
];

export const ActivitiesPreview = () => {
  const ref = useReveal<HTMLDivElement>();
  const preview = activities.slice(0, 5);

  return (
    <section id="activities" className="bg-background py-24 md:py-32 overflow-hidden">
      <div ref={ref} className="container reveal">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">Co-Curricular</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-primary md:text-5xl">
              Beyond the classroom, beyond the ordinary.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Discover agriculture, sports, athletics, performing arts, and environmental projects at Apostolic Carmel Girls Senior School, Eldoret.
            </p>
          </div>
          <Link
            to="/life-at-carmel#activities"
            className="inline-flex items-center rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-elegant"
          >
            View More
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {preview.map((a, i) => (
            <Link
              key={a.title}
              to="/life-at-carmel#activities"
              className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-card shadow-card focus:outline-none focus:ring-2 focus:ring-accent"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <img
                src={a.img}
                alt={a.title}
                width={900}
                height={1125}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110 group-hover:rotate-1"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/25 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
              <div className="absolute inset-0 rounded-xl border border-white/15 transition-[inset] duration-500 group-hover:inset-3" />
              <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-widest uppercase text-white backdrop-blur transition-transform duration-500 group-hover:translate-y-1">
                {a.category}
              </div>
              <div className="absolute inset-x-0 bottom-0 translate-y-5 p-5 text-white transition-transform duration-500 group-hover:translate-y-0">
                <h3 className="mt-2 line-clamp-2 font-display text-2xl font-semibold">{a.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-white/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {a.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Activities = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const ref = useReveal<HTMLDivElement>();

  const scroll = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section id="activities" className="bg-background py-24 md:py-32 overflow-hidden">
      <div ref={ref} className="reveal">
        <div className="container">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">Co-Curricular</span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-primary md:text-5xl">
                Beyond the classroom, beyond the ordinary.
              </h2>
            </div>
            <div className="hidden shrink-0 gap-3 md:flex">
              <button onClick={() => scroll("left")} className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground" aria-label="Previous"><ArrowLeft size={18} /></button>
              <button onClick={() => scroll("right")} className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground" aria-label="Next"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))] pb-6"
        >
          {activities.map((a) => (
            <article
              key={a.title}
              className="group relative snap-start shrink-0 w-[85vw] overflow-hidden rounded-2xl bg-card shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-elegant sm:w-[60vw] md:w-[420px]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={a.img}
                  alt={a.title}
                  width={1024}
                  height={1280}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent opacity-90" />
                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-widest uppercase text-white backdrop-blur transition-transform duration-500 group-hover:translate-y-1">
                  {a.category}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="mt-2 font-display text-2xl font-semibold">{a.title}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/85 opacity-0 transition-all duration-500 group-hover:mt-2 group-hover:max-h-20 group-hover:opacity-100">
                    {a.desc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
