import { useReveal } from "@/hooks/useReveal";
import { Link } from "react-router-dom";
import library from "@/assets/facility-library.jpg";
import lab from "@/assets/facility-lab.jpg";
import sports from "@/assets/facility-sports.jpg";
import chapel from "@/assets/facility-chapel.jpeg";
import ict from "@/assets/facility-ict.jpg";
import dorm from "@/assets/facility-dorm.jpg";
import farm from "@/assets/facility-farm.jpg";
import classroom from "@/assets/about-school.jpg";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const facilities = [
  { img: classroom, title: "Modern Classrooms", desc: "Bright, spacious spaces designed for active learning." },
  { img: library, title: "Library", desc: "A quiet hub of reading, research, and reflection." },
  { img: lab, title: "Science Labs", desc: "Equipped for biology, chemistry & physics experimentation." },
  { img: ict, title: "ICT Lab", desc: "Modern computer labs for digital literacy & coding." },
  { img: dorm, title: "Boarding Dormitories", desc: "Safe, homely accommodation for our boarders." },
  { img: chapel, title: "Chapel & Prayer Grotto", desc: "Sacred spaces nurturing our spiritual life." },
  { img: sports, title: "Sports Grounds", desc: "Generous fields and courts for every athlete." },
  { img: farm, title: "Agricultural Farms", desc: "Ecofriendliness is one of our core values. In line with that the students through he Environmental Club takes care of the environment and school neighbourhood in beautification and conservation projects and activities like flower gardens, treee planting and sustainable agricultural practices in the school farm" },
];

export const FacilitiesPreview = () => {
  const ref = useReveal<HTMLDivElement>();
  const preview = facilities.slice(0, 4);

  return (
    <section id="facilities" className="py-24 md:py-32 bg-secondary/40 overflow-hidden">
      <div ref={ref} className="container reveal">
        <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
          <div className="max-w-2xl">
            <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">Our Facilities</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
              Spaces that inspire excellence.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              A glimpse of the learning, study, science, and digital spaces that support every student.
            </p>
          </div>
          <Link
            to="/life-at-carmel#facilities"
            className="inline-flex items-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 hover:shadow-elegant transition-all duration-300"
          >
            View More
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {preview.map((f, i) => (
            <Link
              key={f.title}
              to="/life-at-carmel#facilities"
              className="group relative aspect-[4/5] overflow-hidden rounded-xl shadow-card bg-card focus:outline-none focus:ring-2 focus:ring-accent"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <img
                src={f.img}
                alt={f.title}
                width={900}
                height={1125}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110 group-hover:rotate-1"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/25 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
              <div className="absolute inset-0 border border-white/15 rounded-xl transition-[inset] duration-500 group-hover:inset-3" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white translate-y-5 transition-transform duration-500 group-hover:translate-y-0">
                <h3 className="mt-2 font-display text-2xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-white/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {f.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Facilities = () => {
  const ref = useReveal<HTMLDivElement>();
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section id="facilities" className="py-24 md:py-32 bg-secondary/40 overflow-hidden">
      <div ref={ref} className="reveal">
        <div className="container">
          <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
            <div className="max-w-2xl">
              <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">Our Facilities</span>
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
                Spaces that inspire excellence.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Every corner of our campus is purposely-built to support faith, learning, and well-being.
              </p>
            </div>
            <div className="hidden md:flex gap-3 shrink-0">
              <button onClick={() => scroll("left")} className="w-12 h-12 rounded-full border border-border bg-card hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 inline-flex items-center justify-center" aria-label="Previous"><ArrowLeft size={18} /></button>
              <button onClick={() => scroll("right")} className="w-12 h-12 rounded-full border border-border bg-card hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 inline-flex items-center justify-center" aria-label="Next"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="hide-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 px-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))]"
        >
          {facilities.map((f, i) => (
            <article
              key={f.title}
              className="snap-start shrink-0 w-[85vw] sm:w-[55vw] md:w-[400px] group rounded-2xl overflow-hidden bg-card shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 relative"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={f.img}
                  alt={f.title}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-display text-2xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-white/85 transition-all duration-500 max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 group-hover:mt-2 overflow-hidden">
                  {f.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
