export const PageHeader = ({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) => (
  <section className="pt-36 pb-16 md:pt-40 md:pb-20 bg-secondary/40">
    <div className="container max-w-4xl">
      <span className="text-base font-semibold tracking-widest uppercase text-accent">{eyebrow}</span>
      <h1 className="mt-4 font-display text-5xl md:text-6xl font-semibold text-primary leading-tight">
        {title}
      </h1>
      <p className="mt-5 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
        {text}
      </p>
    </div>
  </section>
);
