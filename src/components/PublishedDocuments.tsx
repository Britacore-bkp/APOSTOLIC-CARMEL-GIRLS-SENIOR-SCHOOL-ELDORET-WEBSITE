import { useQuery } from "@tanstack/react-query";
import { supabase, type DownloadRow } from "@/lib/supabaseClient";

import { isDocumentUrl } from "@/lib/publishedDocuments";

export const PublishedDocuments = ({ category, title, emptyText }: { category: string; title: string; emptyText: string }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["published-documents", category],
    queryFn: async () => {
      const { data, error } = await supabase.from("downloads")
        .select("id,name,file_url").eq("published", true).eq("category", category)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return ((data ?? []) as Pick<DownloadRow, "id" | "name" | "file_url">[]).filter((item) => isDocumentUrl(item.file_url));
    },
    retry: 1,
  });

  return (
    <section aria-label={title} className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-soft md:p-7">
      <h3 className="font-display text-2xl font-semibold text-primary">{title}</h3>
      {isLoading ? <p role="status" className="mt-4 text-sm text-muted-foreground">Loading documents…</p> : isError ? (
        <p role="status" className="mt-4 text-sm text-muted-foreground">Documents could not be loaded. Please contact the school office on <a href="tel:0112247770" className="text-primary underline">0112 247 770</a>.</p>
      ) : data?.length ? (
        <ul className="mt-4 space-y-3">
          {data.map((item) => <li key={item.id}><a href={item.file_url!} target="_blank" rel="noopener noreferrer" className="inline-block break-words py-2 text-primary underline underline-offset-4">{item.name} <span className="sr-only">(opens in a new tab)</span></a></li>)}
        </ul>
      ) : <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{emptyText}</p>}
    </section>
  );
};
