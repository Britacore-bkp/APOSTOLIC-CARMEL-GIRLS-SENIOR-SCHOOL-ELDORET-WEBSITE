import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const AdmissionsPreview = () => (
  <section id="admissions" aria-labelledby="admissions-heading" className="scroll-mt-28 bg-secondary/40 py-16 md:py-24">
    <div className="container grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <div>
        <h2 id="admissions-heading" className="font-display text-4xl font-semibold text-primary md:text-5xl">Admissions</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Give your daughter a place to learn, belong, and grow in faith. Apply to Apostolic Carmel Girls' Senior School, Eldoret, and let our admissions team guide your family through the next steps.
        </p>
        <Link to="/admissions#admission-form" className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
          Apply Now <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <figure className="overflow-hidden rounded-2xl bg-card shadow-card">
        <img src="/school-media/campus.jpg" alt="School building and gardens at Apostolic Carmel Girls' Senior School, Eldoret" width={960} height={540} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
        <figcaption className="px-5 py-4 text-sm text-muted-foreground">A welcoming environment for learning and growth.</figcaption>
      </figure>
    </div>
  </section>
);
