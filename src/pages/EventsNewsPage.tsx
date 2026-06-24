import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { Footer } from "@/components/Footer";
import { Calendar, Image as ImageIcon, Video } from "lucide-react";
import { MEDIA_BUCKET, supabase, type EventRow, type MediaPhotoRow, type MediaVideoRow } from "@/lib/supabaseClient";
import { toYouTubeEmbed } from "@/lib/youtube";

const EventsNewsPage = () => {
  const [events, setEvents] = useState<Pick<EventRow, "date" | "title" | "description">[]>([]);
  const [videos, setVideos] = useState<{ title: string; description: string; src: string }[]>([]);
  const [photos, setPhotos] = useState<{ caption: string; alt: string; image_url: string }[]>([]);

  useEffect(() => {
    document.title = "Events & News | Apostolic Carmel Girls' Senior School, Eldoret";
    let active = true;
    (async () => {
      const [ev, vi, ph] = await Promise.all([
        supabase
          .from("events")
          .select("date,title,description")
          .eq("published", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("media_videos")
          .select("title,description,youtube_url")
          .eq("published", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("media_photos")
          .select("caption,alt_text,image_url,file_path")
          .eq("published", true)
          .order("sort_order", { ascending: true }),
      ]);
      if (!active) return;
      setEvents(
        ((ev.data as Pick<EventRow, "date" | "title" | "description">[] | null) ?? []).map((e) => ({
          date: e.date,
          title: e.title,
          description: e.description ?? "",
        })),
      );
      setVideos(
        ((vi.data as Pick<MediaVideoRow, "title" | "description" | "youtube_url">[] | null) ?? []).map((v) => ({
          title: v.title,
          description: v.description ?? "",
          src: toYouTubeEmbed(v.youtube_url),
        })),
      );
      setPhotos(
        ((ph.data as Pick<MediaPhotoRow, "caption" | "alt_text" | "image_url" | "file_path">[] | null) ?? []).map(
          (p) => {
            const image_url =
              p.image_url ??
              (p.file_path ? supabase.storage.from(MEDIA_BUCKET).getPublicUrl(p.file_path).data.publicUrl : "");
            return {
              caption: p.caption,
              alt: p.alt_text ?? p.caption,
              image_url,
            };
          },
        ).filter((p) => Boolean(p.image_url)),
      );
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Events & News"
        title="What's happening at ACGSS, Eldoret"
        text="Stay updated with campus events, media highlights, and school announcements."
      />

      {/* Events Calendar */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-full bg-accent-soft text-accent inline-flex items-center justify-center">
              <Calendar size={18} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary">
              Upcoming Events
            </h2>
          </div>
          {events.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {events.map((e, i) => (
                <div
                  key={`${e.title}-${i}`}
                  className="rounded-2xl bg-card border border-border/60 p-6 shadow-card hover:-translate-y-1 hover:shadow-elegant transition-all duration-500"
                >
                  <span className="font-display text-4xl font-semibold text-accent italic">
                    {e.date}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-primary">
                    {e.title}
                  </h3>
                  {e.description && (
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {e.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No events have been published yet.</p>
          )}
        </div>
      </section>

      {/* Video Gallery */}
      <section className="py-20 md:py-28 bg-secondary/40">
        <div className="container">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-full bg-accent-soft text-accent inline-flex items-center justify-center">
              <Video size={18} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary">
              Media Gallery
            </h2>
          </div>
          {videos.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((v, i) => (
                <div
                  key={`${v.title}-${i}`}
                  className="rounded-2xl bg-card border border-border/60 overflow-hidden shadow-card hover:shadow-elegant transition-all duration-500"
                >
                  <div className="aspect-video bg-muted relative">
                    <iframe
                      className="absolute inset-0 w-full h-full rounded-t-2xl"
                      src={v.src}
                      title={v.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-primary">
                      {v.title}
                    </h3>
                    {v.description && (
                      <p className="mt-1 text-sm text-muted-foreground">{v.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No videos have been uploaded yet.</p>
          )}
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-full bg-accent-soft text-accent inline-flex items-center justify-center">
              <ImageIcon size={18} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary">
              Photo Highlights
            </h2>
          </div>
          {photos.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {photos.map((p, i) => (
                <div
                  key={`${p.caption}-${i}`}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-muted border border-border/60"
                >
                  <img
                    src={p.image_url}
                    alt={p.alt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-white font-medium text-sm">{p.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No photo highlights have been uploaded yet.</p>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default EventsNewsPage;
