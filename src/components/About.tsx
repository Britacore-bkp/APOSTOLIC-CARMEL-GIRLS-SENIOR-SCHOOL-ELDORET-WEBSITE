import { useReveal } from "@/hooks/useReveal";
import aboutImage from "@/assets/about-school.jpg";
import { Cross, GraduationCap, Heart, Leaf, ShieldCheck, Sparkles, Flag, Brain } from "lucide-react";

const values = [
  { icon: Cross, label: "Faith in God" },
  { icon: GraduationCap, label: "Academic Excellence" },
  { icon: Sparkles, label: "Character Formation" },
  { icon: Heart, label: "Social Concern" },
  { icon: Brain, label: "Emotional Development" },
  { icon: Leaf, label: "Eco-Friendliness" },
  { icon: Flag, label: "Patriotism" },
  { icon: ShieldCheck, label: "Self Confidence & Responsibility" },
];

export const About = () => {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div ref={ref} className="container reveal">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={aboutImage}
                alt="ACGSS, Eldoret students collaborating in classroom"
                width={1200}
                height={1024}
                loading="lazy"
                className="w-full h-[520px] object-cover"
              />
            </div>
            <div className="hidden md:block absolute -bottom-8 -right-8 bg-card rounded-2xl shadow-elegant p-6 border border-border/60 max-w-[260px]">
              <p className="font-display text-3xl font-semibold text-primary italic">
                "Seeking the Heights"
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                The motto that guides every Carmelite girl.
              </p>
            </div>
            <div className="hidden md:block absolute -top-6 -left-6 w-32 h-32 rounded-2xl bg-accent-soft -z-10" />
          </div>

          <div className="order-1 lg:order-2">
            <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic mb-3">
              About Our School
            </span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-primary leading-[1.05]">
              Nurturing young women to seek the heights.
            </h2>

            <div className="mt-8 space-y-6">
              <div className="border-l-2 border-accent pl-5">
                <p className="font-display text-5xl md:text-6xl font-semibold text-accent italic mb-3">Our Mission</p>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Sharing in Christ&apos;s mission to transform the world in love and compassion, we strive to instill spiritual and moral values; promote social welfare and draw  out the academic potential of young women.
                </p>
              </div>
              <div className="border-l-2 border-primary pl-5">
                <p className="font-display text-5xl md:text-6xl font-semibold text-accent italic mb-3">Our Vision</p>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Nurtured in Carmel&apos;s clime imbued by Gospel values to be catalysts  of positive change in the society.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core values */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">Core Values</span>
            <h3 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-primary">
              The pillars of a Carmelite education
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-4">
            {values.map((v) => (
              <div
                key={v.label}
                className="group flex flex-col items-center text-center p-5 rounded-2xl bg-card border border-border/60 hover:border-accent/40 hover:shadow-card hover:-translate-y-1 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-full bg-accent-soft text-accent inline-flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-500">
                  <v.icon size={20} />
                </div>
                <p className="mt-3 text-xs md:text-sm font-medium text-primary leading-snug">{v.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
