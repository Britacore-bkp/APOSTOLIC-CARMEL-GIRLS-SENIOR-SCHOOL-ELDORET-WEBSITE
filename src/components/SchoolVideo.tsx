import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { supabase, type MediaVideoRow } from "@/lib/supabaseClient";
import { toYouTubeEmbed } from "@/lib/youtube";

type SchoolVideo = Pick<MediaVideoRow, "title" | "youtube_url">;

export const SchoolVideo = () => {
  const [video, setVideo] = useState<SchoolVideo | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const { data, error } = await supabase.from("media_videos")
          .select("title,youtube_url").eq("published", true)
          .order("sort_order", { ascending: true }).limit(1);
        if (active && !error && data?.[0] && /^https:\/\/www\.youtube\.com\/embed\/[A-Za-z0-9_-]{11}$/.test(toYouTubeEmbed(data[0].youtube_url))) {
          setVideo(data[0]);
        }
      } catch {
        // No video section is shown when published school media is unavailable.
      }
    };
    void load();
    return () => { active = false; };
  }, []);

  if (!video) return null;
  return (
    <section aria-labelledby="school-video-heading" className="bg-background py-16 md:py-24">
      <div className="container max-w-5xl">
        <h2 id="school-video-heading" className="font-display text-3xl font-semibold text-primary md:text-4xl">School moments on film</h2>
        <p className="mt-4 text-muted-foreground">{video.title}</p>
        <div className="mt-7 aspect-video overflow-hidden rounded-2xl bg-primary shadow-card">
          {playing ? (
            <iframe src={toYouTubeEmbed(video.youtube_url)} title={video.title} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="h-full w-full border-0" />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} className="flex h-full w-full flex-col items-center justify-center gap-4 p-5 text-primary-foreground hover:bg-primary/80 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-accent">
              <Play size={40} aria-hidden="true" />
              <span className="font-semibold">Watch school video</span>
              <span className="text-sm">Loads YouTube when selected</span>
            </button>
          )}
        </div>
        <a href={video.youtube_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block py-2 text-primary underline underline-offset-4">Watch on YouTube</a>
      </div>
    </section>
  );
};
