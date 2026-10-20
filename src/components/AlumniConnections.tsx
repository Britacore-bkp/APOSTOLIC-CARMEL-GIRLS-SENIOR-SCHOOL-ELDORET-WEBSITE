import { alumniContact, alumniStories } from "@/content/schoolCommunity";
import { toYouTubeEmbed } from "@/lib/youtube";

export const AlumniConnections = () => (
  <section className="bg-background py-16 md:py-24">
    <div className="container">
      {alumniStories.length > 0 && (
        <div className="mb-12">
          <h2 className="font-display text-3xl font-semibold text-primary md:text-4xl">Alumni stories</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {alumniStories.map((story) => {
              const embed = toYouTubeEmbed(story.videoUrl);
              return (
                <article key={`${story.name}-${story.videoUrl}`} className="min-w-0">
                  {/^(https:\/\/www\.youtube\.com\/embed\/[A-Za-z0-9_-]{11})$/.test(embed) ? (
                    <iframe src={embed} title={`${story.name}: ${story.title}`} loading="lazy" allowFullScreen className="aspect-video w-full rounded-xl border-0" />
                  ) : (
                    <video controls preload="none" className="aspect-video w-full rounded-xl bg-primary" aria-label={`${story.name}: ${story.title}`}>
                      <source src={story.videoUrl} />
                      Your browser does not support this video. <a href={story.videoUrl}>Open video</a>.
                    </video>
                  )}
                  <h3 className="mt-4 font-display text-2xl font-semibold text-primary">{story.name}</h3>
                  <p className="mt-2 text-muted-foreground">{story.title}</p>
                </article>
              );
            })}
          </div>
        </div>
      )}
      <h2 className="font-display text-3xl font-semibold text-primary md:text-4xl">Connect with the Alumni Association</h2>
      {alumniContact ? (
        <address className="mt-5 space-y-3 not-italic text-muted-foreground">
          <p className="font-semibold text-primary">{alumniContact.name}</p>
          {alumniContact.email && <p><a href={`mailto:${alumniContact.email}`} className="break-all underline">{alumniContact.email}</a></p>}
          {alumniContact.phone && <p><a href={`tel:${alumniContact.phone}`} className="underline">{alumniContact.phone}</a></p>}
        </address>
      ) : (
        <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">For Alumni Association enquiries, please contact the school office at <a href="mailto:apcarmelrc@gmail.com" className="break-all text-primary underline">apcarmelrc@gmail.com</a> or <a href="tel:0112247770" className="text-primary underline">0112 247 770</a>.</p>
      )}
    </div>
  </section>
);
