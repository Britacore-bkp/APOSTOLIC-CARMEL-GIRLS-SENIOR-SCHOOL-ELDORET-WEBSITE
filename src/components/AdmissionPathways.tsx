import { pathways } from "@/content/pathways";

export const AdmissionPathways = () => (
  <section id="pathways" aria-labelledby="pathways-heading" className="scroll-mt-28 bg-background py-16 md:py-24">
    <div className="container">
      <h2 id="pathways-heading" className="font-display text-4xl font-semibold text-primary md:text-5xl">Learning pathways</h2>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">Explore our Senior School pathways and subjects before choosing your preferred pathway on the admission form.</p>
      <div className="mt-9 grid gap-6 lg:grid-cols-3">
        {pathways.map((pathway) => (
          <article key={pathway.pathway} className="min-w-0 rounded-2xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display text-2xl font-semibold text-primary">{pathway.pathway}</h3>
            <ul className="mt-5 grid gap-2 text-muted-foreground">
              {pathway.subjects.map((subject) => <li key={subject} className="border-l-2 border-accent pl-3">{subject}</li>)}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground"><span className="font-semibold text-primary">Career paths: </span>{pathway.careers}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
