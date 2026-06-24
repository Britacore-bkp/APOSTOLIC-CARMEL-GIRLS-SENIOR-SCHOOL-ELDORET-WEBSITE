import { useEffect, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { cn } from "@/lib/utils";

type TourPhoto = {
  title: string;
  area: string;
  fileName: string;
  size?: "wide" | "tall" | "large";
};

// Put tour photos in public/virtual-tour using these exact names.
// The page will show placeholders until each matching file exists.
const tourPhotos: TourPhoto[] = [
  { title: "Main Gate", area: "Entrance", fileName: "01-main-gate.jpg", size: "large" },
  { title: "School Driveway", area: "Entrance", fileName: "02-school-driveway.jpg" },
  { title: "Reception View", area: "Entrance", fileName: "03-reception-view.jpg", size: "tall" },
  { title: "Administration Block", area: "Front Office", fileName: "04-administration-block.jpg", size: "wide" },
  { title: "Visitor Waiting Area", area: "Front Office", fileName: "05-visitor-waiting-area.jpg" },
  { title: "School Courtyard", area: "Campus Walk", fileName: "06-school-courtyard.jpg", size: "large" },
  { title: "Classroom Block", area: "Academic Wing", fileName: "07-classroom-block.jpg" },
  { title: "Classroom Interior", area: "Academic Wing", fileName: "08-classroom-interior.jpg", size: "wide" },
  { title: "Science Laboratory", area: "Academic Wing", fileName: "09-science-laboratory.jpg", size: "tall" },
  { title: "ICT Lab", area: "Academic Wing", fileName: "10-ict-lab.jpg" },
  { title: "Library Entrance", area: "Library", fileName: "11-library-entrance.jpg", size: "wide" },
  { title: "Library Study Area", area: "Library", fileName: "12-library-study-area.jpg" },
  { title: "Chapel Exterior", area: "Faith Life", fileName: "13-chapel-exterior.jpg", size: "large" },
  { title: "Chapel Interior", area: "Faith Life", fileName: "14-chapel-interior.jpg" },
  { title: "Dormitory Block", area: "Boarding", fileName: "15-dormitory-block.jpg" },
  { title: "Dining Hall", area: "Student Life", fileName: "17-dining-hall.jpg", size: "tall" },
  { title: "Kitchen Area", area: "Student Life", fileName: "18-kitchen-area.jpg" },
  { title: "Sports Field", area: "Sports", fileName: "19-sports-field.jpg", size: "large" },
  { title: "School Farm", area: "Environment", fileName: "21-school-farm.jpg", size: "wide" },
  { title: "Flower Gardens", area: "Environment", fileName: "22-flower-gardens.jpg" },
  { title: "Pathways", area: "Campus Walk", fileName: "23-pathways.jpg" },
  { title: "Final Campus View", area: "Campus Walk", fileName: "24-final-campus-view.jpg", size: "wide" },
];

const imagePath = (fileName: string) => `/virtual-tour/${fileName}`;

const tileClass = {
  wide: "sm:col-span-2",
  tall: "sm:row-span-2",
  large: "sm:col-span-2 sm:row-span-2",
};

const VirtualTourPage = () => {
  const [active, setActive] = useState<number | null>(null);
  const [missingPhotos, setMissingPhotos] = useState<Set<number>>(() => new Set());

  useEffect(() => {
    document.title = "Virtual Tour | Apostolic Carmel Girls' Senior School, Eldoret";
  }, []);

  const getNextPhotoIndex = (start: number, direction: -1 | 1) => {
    for (let step = 1; step <= tourPhotos.length; step += 1) {
      const nextIndex = (start + direction * step + tourPhotos.length) % tourPhotos.length;
      if (!missingPhotos.has(nextIndex)) return nextIndex;
    }

    return start;
  };

  const showPrevious = () => {
    setActive((index) => (index === null ? null : getNextPhotoIndex(index, -1)));
  };

  const showNext = () => {
    setActive((index) => (index === null ? null : getNextPhotoIndex(index, 1)));
  };

  useEffect(() => {
    if (active === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Virtual Tour"
        title="A photo walk through ACGSS, Eldoret."
        text="Explore campus life through our gallery — facilities, classrooms, chapel, and grounds."
      />

      <section className="py-12 md:py-16">
        <div className="container">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold text-primary md:text-4xl">
                
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              
            </p>
          </div>

          <div className="grid auto-rows-[170px] grid-cols-1 gap-2 sm:grid-cols-3 md:auto-rows-[190px] lg:grid-cols-4">
            {tourPhotos.map((photo, index) => {
              const hasPhoto = !missingPhotos.has(index);

              return (
                <button
                  key={`${photo.area}-${photo.title}`}
                  type="button"
                  onClick={() => hasPhoto && setActive(index)}
                  disabled={!hasPhoto}
                  className={cn(
                    "group relative overflow-hidden rounded-lg bg-secondary text-left shadow-soft transition-transform duration-300",
                    hasPhoto && "hover:z-10 hover:scale-[1.015] hover:shadow-elegant focus:outline-none focus:ring-2 focus:ring-accent",
                    photo.size && tileClass[photo.size]
                  )}
                  aria-label={hasPhoto ? `Open ${photo.title}` : `${photo.title} photo slot: ${photo.fileName}`}
                >
                  {hasPhoto ? (
                    <img
                      src={imagePath(photo.fileName)}
                      alt={photo.title}
                      width={1200}
                      height={900}
                      loading={index < 4 ? "eager" : "lazy"}
                      onError={() => setMissingPhotos((current) => new Set(current).add(index))}
                      className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,hsl(var(--secondary)),hsl(var(--accent-soft)))] px-4 text-center">
                      <Camera size={30} className="text-primary/45" />
                      <span className="break-all rounded bg-white/70 px-2 py-1 text-xs font-medium text-primary shadow-soft">
                        {photo.fileName}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent p-3 text-white">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-accent">
                      <MapPin size={12} />
                      {String(index + 1).padStart(2, "0")} / {photo.area}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold leading-tight">{photo.title}</h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-primary"
            aria-label="Close tour photo"
          >
            <X size={20} />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            className="absolute left-5 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-primary sm:inline-flex"
            aria-label="Previous tour photo"
          >
            <ChevronLeft size={20} />
          </button>
          {!missingPhotos.has(active) && (
            <img
              src={imagePath(tourPhotos[active].fileName)}
              alt={tourPhotos[active].title}
              className="max-h-[86vh] max-w-[92vw] rounded-lg object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          )}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="absolute right-5 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-primary sm:inline-flex"
            aria-label="Next tour photo"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      <Footer />
    </main>
  );
};

export default VirtualTourPage;
