import type { StaffProfile } from "@/content/schoolCommunity";

export const StaffProfiles = ({ profiles }: { profiles: StaffProfile[] }) => (
  <div className="mt-6 grid gap-5 sm:grid-cols-2">
    {profiles.map((profile) => (
      <article key={profile.name} className="min-w-0 overflow-hidden rounded-xl border border-border bg-background">
        <img src={profile.image} alt={profile.name} width={480} height={480} loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
        <div className="p-5">
          <h4 className="font-display text-xl font-semibold text-primary">{profile.name}</h4>
          <p className="mt-2 text-sm text-muted-foreground">{profile.role}</p>
          {profile.subjects && <p className="mt-2 text-sm text-muted-foreground">Subjects: {profile.subjects}</p>}
          {profile.boardingMistress && <p className="mt-2 text-sm font-semibold text-primary">Boarding Mistress</p>}
        </div>
      </article>
    ))}
  </div>
);
