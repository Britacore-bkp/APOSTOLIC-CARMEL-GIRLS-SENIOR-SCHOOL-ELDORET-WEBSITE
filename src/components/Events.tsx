import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Download, FileText } from "lucide-react";
import { toast } from "sonner";
import { useReveal } from "@/hooks/useReveal";
import { supabase, type EventRow, type DownloadRow } from "@/lib/supabaseClient";

const fallbackEvents: Pick<EventRow, "date" | "title">[] = [
  { date: "Sep 5", title: "Term 3 Opens" },
  { date: "Oct 18", title: "ACGSS Day Celebration" },
  { date: "Nov 02", title: "Open Day & Campus Tour" },
  { date: "Dec 07", title: "Closing Mass & Speech Day" },
];

const fallbackDownloads: Pick<DownloadRow, "name" | "file_url">[] = [
  { name: "School Prospectus", file_url: null },
  { name: "Fee Structure 2026", file_url: null },
  { name: "Latest Newsletter", file_url: null },
];

export const Events = () => {
  const ref = useReveal<HTMLDivElement>();
  const [calendar, setCalendar] = useState(fallbackEvents);
  const [downloads, setDownloads] = useState(fallbackDownloads);

  useEffect(() => {
    let active = true;
    (async () => {
      const [{ data: ev }, { data: dl }] = await Promise.all([
        supabase
          .from("events")
          .select("date,title")
          .eq("published", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("downloads")
          .select("name,file_url")
          .eq("published", true)
          .order("sort_order", { ascending: true }),
      ]);
      if (!active) return;
      if (ev) setCalendar((ev as typeof fallbackEvents).slice(0, 4));
      if (dl && dl.length) {
        setDownloads(
          (dl as typeof fallbackDownloads).filter(
            (item) => item.name.trim().toLowerCase() !== "data privacy policy",
          ),
        );
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="events" className="py-24 md:py-32 bg-background">
      <div ref={ref} className="container reveal">
        <div className="mb-12 max-w-2xl">
          <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">Events &</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
            News
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-card border border-border/60 p-8 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent-soft text-accent inline-flex items-center justify-center">
                <Calendar size={18} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-primary">Events Calendar</h3>
            </div>
            <ul className="divide-y divide-border">
              {calendar.map((c, i) => (
                <li key={`${c.title}-${i}`} className="flex items-center gap-5 py-4">
                  <span className="font-display text-2xl font-semibold text-accent w-20 shrink-0">{c.date}</span>
                  <span className="text-foreground/80">{c.title}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                to="/events-news"
                className="inline-flex items-center rounded-full border border-primary/20 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                View more events
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-card border border-border/60 p-8 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent-soft text-accent inline-flex items-center justify-center">
                <Download size={18} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-primary">Downloads</h3>
            </div>
            <ul className="grid sm:grid-cols-2 gap-3">
              {downloads.map((d, i) => (
                <li key={`${d.name}-${i}`}>
                  <button
                    type="button"
                    onClick={() => {
                      if (!d.file_url) {
                        toast.error(`No file has been uploaded yet for "${d.name}".`);
                        return;
                      }

                      const link = document.createElement("a");
                      link.href = d.file_url;
                      link.download = "";
                      link.target = "_blank";
                      link.rel = "noopener noreferrer";
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="group flex items-center gap-3 p-4 rounded-xl border border-border hover:border-accent hover:bg-accent-soft/40 transition-all"
                  >
                    <FileText size={18} className="text-accent shrink-0" />
                    <span className="text-sm font-medium text-primary flex-1">{d.name}</span>
                    <Download size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
