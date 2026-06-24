import { useReveal } from "@/hooks/useReveal";
import heritageImage from "@/assets/veronica.jpg";

const milestones = [
  {
    year: "1868",
    title: "Apostolic Carmel founded",
    desc: "The Apostolic Carmel Congregation begins in France, dedicated to the education and empowerment of girls.",
  },
  {
    year: "20th C.",
    title: "Mission expands globally",
    desc: "Carmelite Sisters carry their mission across continents, opening schools that uplift young women.",
  },
  {
    year: "Today",
    title: "Rooted in Eldoret",
    desc: "Apostolic Carmel Girls' Senior School, Eldoret flourishes in Racecourse under the Archdiocese of Eldoret, shaping leaders of faith and substance.",
  },
  {
    year: "Tomorrow",
    title: "Seeking the Heights",
    desc: "We continue to nurture confident, compassionate young women ready to transform their world.",
  },
];

export const History = () => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="history" className="py-24 md:py-32 bg-secondary/40">
      <div ref={ref} className="container reveal">
        <div className="max-w-2xl mb-16">
          <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">Our Heritage</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
            A legacy of faith, learning, and the empowered woman.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            From France in 1868 to Eldoret today - over 150 years of educating girls with purpose.
          </p>
        </div>

        <div className="mb-20 grid lg:grid-cols-5 gap-8 items-center rounded-2xl bg-card border border-border/60 shadow-card overflow-hidden">
          <div className="lg:col-span-2 bg-accent-soft/50 p-6 md:p-8">
            <div className="relative aspect-[4/3] rounded-xl bg-background border border-border/60 overflow-hidden flex items-center justify-center">
              <img
                src={heritageImage}
                alt="Venerable Mother Veronica of the Passion"
                width={900}
                height={675}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-contain p-4"
              />
            </div>
          </div>

          <div className="lg:col-span-3 p-6 md:p-10">
            <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">Foundress of the Apostolic Carmel Congregation</span>
            <h3 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
              Venerable Mother Veronica of the Passion
            </h3>
            <p className="mt-2 font-medium text-primary/80">1823 - 1906</p>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Mother Veronica's vision gave the Apostolic Carmel its enduring mission: education rooted
              in prayer, compassion, courage, and the dignity of every young person.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Her legacy continues in every Carmelite school that forms girls to seek the heights in
              faith, knowledge, service, and character.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
          <div className="space-y-12 md:space-y-16">
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className={`relative md:grid md:grid-cols-2 md:gap-12 items-center ${
                  i % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
                }`}
              >
                <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                  <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">
                    {m.year}
                  </span>
                  <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-primary">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{m.desc}</p>
                </div>
                <div className="hidden md:block" />
                <span className="absolute left-4 md:left-1/2 top-3 -translate-x-1/2 w-3 h-3 rounded-full bg-accent ring-4 ring-background" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
