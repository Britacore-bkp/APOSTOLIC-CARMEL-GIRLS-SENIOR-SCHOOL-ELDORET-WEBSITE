import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const heroImages = [
  "/hero/1.jpg",
  "/hero/2.jpg",
  "/hero/3.jpg",
  "/hero/4.jpg",
  "/hero/5.jpg",
];

const tourButtonImages = [
  "/virtual-tour/01-main-gate.jpg",
  "/virtual-tour/04-administration-block.jpg",
  "/virtual-tour/14-chapel-interior.jpg",
  "/virtual-tour/19-sports-field.jpg",
];

export const Hero = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((c) => (c + 1) % heroImages.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[760px] min-h-[max(760px,100svh)] w-full overflow-hidden bg-primary"
    >
      {/* Auto-scrolling hero image carousel */}
      <div className="absolute inset-0">
        {heroImages.map((src, i) => (
          <img
            key={src}
            src={src}
            alt="Apostolic Carmel Girls' Senior School, Eldoret campus"
            width={1920}
            height={1080}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1800ms] ease-in-out ${
              i === active ? "opacity-100 animate-slow-zoom" : "opacity-0"
            }`}
            loading={i === 0 ? "eager" : "lazy"}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,58,46,0.12)_0%,rgba(31,58,46,0.42)_52%,rgba(12,28,22,0.78)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,39,24,0.72)_0%,rgba(11,37,26,0.38)_42%,rgba(31,58,46,0.04)_100%)]" />
      </div>
      {/* Content */}
      <div className="relative z-10 container flex min-h-[max(760px,100svh)] flex-col justify-center items-start text-white pt-28 pb-24">
        

        <h1
          className="mt-6 font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-semibold leading-[1.02] max-w-5xl animate-fade-in-slow"
          style={{ animationDelay: "200ms" }}
        >
          Apostolic Carmel
          <br />
          <em className="not-italic font-serif-alt italic text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent to-yellow-200">
            Girls' Senior School, Eldoret
          </em>
        </h1>

        <p
          className="mt-6 max-w-xl text-lg md:text-xl text-white/90 font-light leading-relaxed animate-fade-in"
          style={{ animationDelay: "500ms" }}
        >
          <span className="block font-serif-alt text-2xl italic text-white">More than just a school</span>
          <span className="mt-2 block">A place where your child grows in wisdom, heart and faith</span>
        </p>

        <div
          className="mt-10 flex flex-wrap items-center gap-4 animate-fade-in"
          style={{ animationDelay: "700ms" }}
        >
          <Link
            to="/admissions#admission-form"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-primary shadow-elegant hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors"
          >
            Apply for Admission <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a
            href="/virtual-tour"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground shadow-elegant hover:shadow-hero hover:-translate-y-0.5 transition-all duration-500 ease-smooth"
          >
            {tourButtonImages.map((src, index) => (
              <span
                key={src}
                aria-hidden="true"
                className="absolute inset-0 opacity-0 animate-tour-button-image"
                style={{ animationDelay: `${index * 2.8}s` }}
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </span>
            ))}
            <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(214,171,74,0.92)_0%,rgba(214,171,74,0.62)_45%,rgba(31,58,46,0.72)_100%)] transition-opacity duration-500 group-hover:opacity-80" />
            <span className="relative z-10">Virtual Tour</span>
            <ArrowRight
              size={18}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/70 hover:text-white animate-fade-in"
        style={{ animationDelay: "1100ms" }}
        aria-label="Scroll down"
      >
        <ChevronDown size={28} className="animate-bounce" />
      </a>
    </section>
  );
};
