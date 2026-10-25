import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import g1 from "@/assets/gallery-1.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import g7 from "@/assets/gallery-7.jpg";
import g8 from "@/assets/gallery-8.jpg";
import g9 from "@/assets/gallery-9.jpg";
import g10 from "@/assets/gallery-10.jpg";
import g11 from "@/assets/gallery-11.jpg";
import g12 from "@/assets/gallery-13.jpg";
import g13 from "@/assets/gallery-12.jpg";
import g14 from "@/assets/event-cultural.jpg";
import g15 from "@/assets/gallery/IMG_20260528_150135_556.jpg";
import g16 from "@/assets/gallery/IMG_20260605_142408_435.jpg";
import g17 from "@/assets/gallery/IMG_20260605_142433_670.jpg";
import g18 from "@/assets/gallery/IMG_20260605_145234_484.jpg";
import g19 from "@/assets/gallery/IMG_20260618_164801_024.jpg";
import g20 from "@/assets/gallery/IMG_20260712_173906_020.jpg";
import g21 from "@/assets/gallery/IMG_20260712_173923_796.jpg";
import g22 from "@/assets/gallery/IMG_20260715_112025_501.jpg";
import g23 from "@/assets/gallery/IMG_20260808_145107_960.jpg";
import g24 from "@/assets/gallery/IMG_20261013_145844_838.jpg";
import g25 from "@/assets/gallery/pm_1790420496475_cmp.jpg";
import g26 from "@/assets/gallery/pm_1790420551073_cmp.jpg";
import g27 from "@/assets/gallery/pm_1790420557026_cmp.jpg";

const images = [
  { src: g1, alt: "Aerial view of campus" },
  { src: "/school-media/students.jpg", alt: "Apostolic Carmel students and a staff member gathered outside the school building" },
  { src: g3, alt: "Students in courtyard" },
  { src: g4, alt: "Students reading in library" },
  { src: g5, alt: "Students around campus" },
  { src: g6, alt: "School life moment" },
  { src: g7, alt: "Students gathered together" },
  { src: g8, alt: "Campus activity" },
  { src: g9, alt: "Students during school day" },
  { src: g10, alt: "ACGSS, Eldoret community moment" },
  { src: g11, alt: "Students enjoying sports" },
  { src: g12, alt: "Students performing music" },
  { src: g13, alt: "Students in the library" },
  { src: g14, alt: "Cultural event celebration" },
  { src: g15, alt: "Students and staff gathered on the school grounds" },
  { src: g16, alt: "Students taking part in an outdoor group activity among the trees" },
  { src: g17, alt: "Students and staff gathered in a circle outdoors" },
  { src: g18, alt: "Students caring for the school grounds" },
  { src: g19, alt: "Students enjoying a group activity on the lawn" },
  { src: g20, alt: "Students listening to a speaker during a school gathering" },
  { src: g21, alt: "Students gathered in the school hall" },
  { src: g22, alt: "Students standing together during a school service" },
  { src: g23, alt: "Students in colourful dresses gathered with staff outdoors" },
  { src: g24, alt: "Students and staff celebrating a school award" },
  { src: g25, alt: "School community attending an assembly in the hall" },
  { src: g26, alt: "Students and guests posing together on campus" },
  { src: g27, alt: "Students smiling together outside the school building" },
];

export const Gallery = () => {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const ref = useReveal<HTMLDivElement>();

  const next = useCallback(() => setCurrent((c) => (c + 1) % images.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), []);

  // Auto-advance
  useEffect(() => {
    if (lightbox !== null) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next, lightbox]);

  // Keyboard
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i! + 1) % images.length);
      if (e.key === "ArrowLeft") setLightbox((i) => (i! - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-secondary/40">
      <div ref={ref} className="container reveal">
        <div className="max-w-2xl mb-12">
          <span className="text-base font-semibold tracking-widest uppercase text-accent">
            Student Life at ACGSS Eldoret
          </span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
            Moments that shape us.
          </h2>
        </div>

        <figure className="mb-8 overflow-hidden rounded-2xl bg-card shadow-card">
          <img src="/school-media/students.jpg" alt="Apostolic Carmel students and a staff member gathered outside the school building" width={1280} height={567} loading="lazy" decoding="async" className="aspect-[1280/567] w-full object-cover" />
          <figcaption className="px-5 py-4 text-sm text-muted-foreground">Growing together in the Carmelite school community.</figcaption>
        </figure>

        <div className="relative rounded-2xl overflow-hidden shadow-elegant aspect-[16/9] bg-primary">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setLightbox(i)}
              className="absolute inset-0 flex items-center justify-center bg-primary transition-opacity duration-1000 ease-smooth"
              style={{ opacity: i === current ? 1 : 0, pointerEvents: i === current ? "auto" : "none" }}
              aria-label={`View ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                width={1600}
                height={1024}
                loading={i === 0 ? "eager" : "lazy"}
                className="h-full w-full object-contain"
              />
            </button>
          ))}

          {/* Controls */}
          <button
            onClick={prev}
            className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-dark text-white hover:bg-white hover:text-primary transition-all duration-300 inline-flex items-center justify-center"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-dark text-white hover:bg-white hover:text-primary transition-all duration-300 inline-flex items-center justify-center"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex max-w-[calc(100%-2rem)] flex-wrap justify-center gap-2 md:bottom-6">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === current ? "w-10 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass-dark text-white inline-flex items-center justify-center hover:bg-white hover:text-primary transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <button
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-dark text-white inline-flex items-center justify-center hover:bg-white hover:text-primary transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i! - 1 + images.length) % images.length); }}
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <img
            src={images[lightbox].src}
            alt={images[lightbox].alt}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-dark text-white inline-flex items-center justify-center hover:bg-white hover:text-primary transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i! + 1) % images.length); }}
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </section>
  );
};
