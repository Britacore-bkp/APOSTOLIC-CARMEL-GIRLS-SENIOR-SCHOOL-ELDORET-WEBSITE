import { useReveal } from "@/hooks/useReveal";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "STEM", value: 45, color: "hsl(150 40% 25%)" },
  { name: "Social Sciences", value: 30, color: "hsl(40 60% 50%)" },
  { name: "Arts", value: 25, color: "hsl(150 30% 50%)" },
];

const pathways = [
  {
    pathway: "STEM",
    subjects: "Mathematics, Physics, Chemistry, Biology, Computer Studies",
    careers: "Engineering, Medicine, Data Science, Research",
  },
  {
    pathway: "Social Sciences",
    subjects: "History, Geography, CRE, Business Studies, Fasihi, Literature, Agriculture, Languages",
    careers: "Law, Public Policy, Education, Diplomacy",
  },
  {
    pathway: "Arts & Sports Science",
    subjects: "Music, Fine Art, Drama, Physical Education",
    careers: "Creative Industries, Communications, Sports Science",
  },
];

export const Curricula = () => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="curricula" className="py-24 md:py-32 bg-background">
      <div ref={ref} className="container reveal">
        <div className="max-w-2xl mb-14">
          <span className="text-base font-semibold tracking-widest uppercase text-accent">Curricula</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
            Three pathways. Endless possibilities.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Aligned with the Competency-Based Curriculum, our Senior School offers tailored learning
            tracks that prepare every girl for meaningful study and career.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="bg-card rounded-2xl shadow-card p-6 md:p-10 border border-border/60">
            <h3 className="font-display text-2xl font-semibold text-primary mb-2">Pathway distribution</h3>
            <p className="text-sm text-muted-foreground mb-6">
              How our students are distributed across the three pathways.
            </p>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={120}
                    paddingAngle={3}
                    dataKey="value"
                    animationDuration={1200}
                  >
                    {data.map((entry, i) => (
                      <Cell key={i} fill={entry.color} stroke="hsl(var(--background))" strokeWidth={3} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      fontSize: "13px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              {data.map((d) => (
                <div key={d.name} className="text-center">
                  <span className="inline-block w-3 h-3 rounded-full mr-2" style={{ background: d.color }} />
                  <span className="text-sm font-medium text-primary">{d.name}</span>
                  <p className="text-xs text-muted-foreground">{d.value}%</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <h3 className="font-display text-3xl font-semibold text-primary">A future-ready foundation</h3>
            <p className="text-muted-foreground leading-relaxed">
              Our curriculum blends rigorous academics with character formation, faith, and creativity;
              ensuring every student leaves equipped for the next chapter, whether university, vocation, or service.
            </p>
            <ul className="space-y-3">
              {["Specialised laboratories & ICT integration", "Mentorship by qualified, faith-led staff", "Career guidance & university placement support"].map((p) => (
                <li key={p} className="flex gap-3 items-start">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                  <span className="text-foreground/80">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden border border-border/60 shadow-card bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="px-6 py-4 font-display text-base font-semibold">Pathway</th>
                  <th className="px-6 py-4 font-display text-base font-semibold">Subjects</th>
                  <th className="px-6 py-4 font-display text-base font-semibold">Career Paths</th>
                </tr>
              </thead>
              <tbody>
                {pathways.map((p, i) => (
                  <tr key={p.pathway} className={i % 2 ? "bg-secondary/40" : ""}>
                    <td className="px-6 py-5 font-medium text-primary">{p.pathway}</td>
                    <td className="px-6 py-5 text-muted-foreground">{p.subjects}</td>
                    <td className="px-6 py-5 text-muted-foreground">{p.careers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
