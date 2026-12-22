import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Check,
  Download,
  FileText,
  GraduationCap,
  Heart,
  ImagePlus,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  Plus,
  Save,
  Trash2,
  Upload,
  UserPlus,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  DOWNLOADS_BUCKET,
  supabase,
  type AdmissionRow,
  type AlumniAssociationRow,
  type ContactMessageRow,
  type DownloadRow,
  type EventRow,
  type StaffApplicationRow,
} from "@/lib/supabaseClient";
import { toast } from "@/hooks/use-toast";

const getSupabaseActionError = (
  error: { code?: string; message?: string } | null,
  action: string,
) => {
  if (!error) return `${action} failed.`;

  const message = error.message ?? "";
  if (error.code === "42501" || message.toLowerCase().includes("row-level security")) {
    return `Your signed-in account does not have admin database access yet. Add your Supabase auth user to public.admin_users, then try again.`;
  }

  return message || `${action} failed.`;
};

const parseLabeledLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .reduce<Record<string, string>>((acc, line) => {
      const separator = line.indexOf(":");
      if (separator === -1) return acc;
      const key = line.slice(0, separator).trim();
      const value = line.slice(separator + 1).trim();
      if (key) acc[key] = value;
      return acc;
    }, {});

const AdminDashboardPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const section = searchParams.get("section") ?? "overview";
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [events, setEvents] = useState<EventRow[]>([]);
  const [downloads, setDownloads] = useState<DownloadRow[]>([]);
  const [messages, setMessages] = useState<ContactMessageRow[]>([]);
  const [applications, setApplications] = useState<StaffApplicationRow[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionRow[]>([]);
  const [alumni, setAlumni] = useState<AlumniAssociationRow[]>([]);
  const [saving, setSaving] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    document.title = "Admin Dashboard | ACGSS, Eldoret";
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setAuthed(!!session);
      setEmail(session?.user?.email ?? "");
    });
    supabase.auth.getSession().then(({ data }) => {
      setAuthed(!!data.session);
      setEmail(data.session?.user?.email ?? "");
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!authed) return;
    void loadAll();
  }, [authed]);

  const loadAll = async () => {
    const [ev, dl, msg, app, adm, alu] = await Promise.all([
      supabase.from("events").select("*").order("sort_order", { ascending: true }),
      supabase.from("downloads").select("*").order("sort_order", { ascending: true }),
      supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
      supabase.from("staff_applications").select("*").order("created_at", { ascending: false }),
      supabase.from("admissions").select("*").order("created_at", { ascending: false }),
      supabase.from("alumni_association").select("*").order("created_at", { ascending: false }),
    ]);
    if (ev.error) {
      toast({
        title: "Failed to load events",
        description: getSupabaseActionError(ev.error, "Loading events"),
        variant: "destructive",
      });
    }
    if (dl.error) {
      toast({
        title: "Failed to load downloads",
        description: getSupabaseActionError(dl.error, "Loading downloads"),
        variant: "destructive",
      });
    }
    setEvents((ev.data as EventRow[]) ?? []);
    setDownloads((dl.data as DownloadRow[]) ?? []);
    setMessages((msg.data as ContactMessageRow[]) ?? []);
    setApplications((app.data as StaffApplicationRow[]) ?? []);
    setAdmissions((adm.data as AdmissionRow[]) ?? []);
    setAlumni((alu.data as AlumniAssociationRow[]) ?? []);
  };

  const markAlumniRead = async (id: string, read: boolean) => {
    setAlumni((items) => items.map((i) => (i.id === id ? { ...i, read } : i)));
    await supabase.from("alumni_association").update({ read }).eq("id", id);
  };
  const deleteAlumni = async (id: string) => {
    const { error } = await supabase.from("alumni_association").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setAlumni((items) => items.filter((i) => i.id !== id));
  };

  const markAdmissionRead = async (id: string, read: boolean) => {
    setAdmissions((items) => items.map((i) => (i.id === id ? { ...i, read } : i)));
    await supabase.from("admissions").update({ read }).eq("id", id);
  };
  const deleteAdmission = async (id: string) => {
    const { error } = await supabase.from("admissions").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setAdmissions((items) => items.filter((i) => i.id !== id));
  };

  const markMessageRead = async (id: string, read: boolean) => {
    setMessages((items) => items.map((i) => (i.id === id ? { ...i, read } : i)));
    await supabase.from("contact_messages").update({ read }).eq("id", id);
  };
  const deleteMessage = async (id: string) => {
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setMessages((items) => items.filter((i) => i.id !== id));
  };
  const markAppRead = async (id: string, read: boolean) => {
    setApplications((items) => items.map((i) => (i.id === id ? { ...i, read } : i)));
    await supabase.from("staff_applications").update({ read }).eq("id", id);
  };
  const deleteApp = async (id: string) => {
    const { error } = await supabase.from("staff_applications").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setApplications((items) => items.filter((i) => i.id !== id));
  };

  const downloadApplicationFile = async (application: StaffApplicationRow) => {
    if (!application.cv_file_name) return;
    let path = application.cv_file_path;
    // Older submissions stored only the original filename; uploaded objects use a timestamped path.
    if (!path) {
      const { data, error } = await supabase.storage.from(DOWNLOADS_BUCKET).list("applications");
      if (error) return toast({ title: "Could not find attachment", description: error.message, variant: "destructive" });
      const match = (data ?? [])
        .filter((item) => item.name.endsWith(`-${application.cv_file_name}`))
        .sort((a, b) => b.name.localeCompare(a.name))[0];
      if (!match) return toast({ title: "Attachment not found", description: "This older application has no matching uploaded file in storage.", variant: "destructive" });
      path = `applications/${match.name}`;
    }
    const { data, error } = await supabase.storage.from(DOWNLOADS_BUCKET).createSignedUrl(path, 60, { download: application.cv_file_name });
    if (error || !data?.signedUrl) return toast({ title: "Download failed", description: error?.message ?? "Could not create a download link.", variant: "destructive" });
    const link = document.createElement("a");
    link.href = data.signedUrl;
    link.download = application.cv_file_name;
    link.rel = "noopener";
    document.body.appendChild(link); link.click(); link.remove();
  };

  const publishedEvents = useMemo(() => events.filter((i) => i.published), [events]);
  const publishedDownloads = useMemo(() => downloads.filter((i) => i.published), [downloads]);

  const exportRows: Record<string, Record<string, unknown>[]> = {
    events: events, downloads, messages, applications, admissions, alumni,
  };
  const sectionTitle = ({ events: "Events Calendar", downloads: "Downloads", messages: "Contact Messages", applications: "Staff Applications", admissions: "Student Admissions", alumni: "Alumni Association" } as Record<string, string>)[section] ?? "Dashboard";
  const exportData = (format: "csv" | "pdf") => {
    const rows = exportRows[section] ?? Object.entries(exportRows).flatMap(([key, value]) => value.map((row) => ({ section: key, ...row })));
    if (format === "pdf") {
      const printable = window.open("", "_blank");
      if (!printable) return toast({ title: "Allow pop-ups to create the PDF", variant: "destructive" });
      const esc = (v: unknown) => String(v ?? "").replace(/[&<>\"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[c]!);
      printable.document.write(`<html><head><title>${sectionTitle}</title><style>body{font:12px Arial;padding:24px}h1{color:#6b1533}article{border-bottom:1px solid #ccc;padding:10px 0;white-space:pre-wrap}</style></head><body><h1>${sectionTitle}</h1>${rows.map((row) => `<article>${esc(Object.entries(row).filter(([k]) => k !== "id").map(([k,v]) => `${k.replaceAll("_", " ")}: ${Array.isArray(v) ? v.join(", ") : v ?? ""}`).join("\n"))}</article>`).join("")}</body></html>`);
      printable.document.close(); printable.focus(); printable.print();
      return;
    }
    const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
    const cell = (v: unknown) => `"${String(Array.isArray(v) ? v.join("; ") : v ?? "").replace(/"/g, '""')}"`;
    const csv = [columns.map(cell).join(","), ...rows.map((row) => columns.map((key) => cell(row[key])).join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${section === "overview" ? "dashboard" : sectionTitle.toLowerCase().replaceAll(" ", "-")}.csv`; anchor.click(); URL.revokeObjectURL(url);
  };

  const updateEvent = (id: string, patch: Partial<EventRow>) =>
    setEvents((items) => items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  const updateDownload = (id: string, patch: Partial<DownloadRow>) =>
    setDownloads((items) => items.map((item) => (item.id === id ? { ...item, ...patch } : item)));

  const toggleEventPublished = async (item: EventRow) => {
    const nextPublished = !item.published;
    updateEvent(item.id, { published: nextPublished });

    const { error } = await supabase
      .from("events")
      .update({ published: nextPublished })
      .eq("id", item.id);

    if (error) {
      updateEvent(item.id, { published: item.published });
      toast({
        title: "Publish update failed",
        description: getSupabaseActionError(error, "Updating event"),
        variant: "destructive",
      });
      return;
    }

    toast({ title: nextPublished ? "Event published" : "Event moved to draft" });
  };

  const toggleDownloadPublished = async (item: DownloadRow) => {
    const nextPublished = !item.published;
    updateDownload(item.id, { published: nextPublished });

    const { error } = await supabase
      .from("downloads")
      .update({ published: nextPublished })
      .eq("id", item.id);

    if (error) {
      updateDownload(item.id, { published: item.published });
      toast({
        title: "Publish update failed",
        description: getSupabaseActionError(error, "Updating download"),
        variant: "destructive",
      });
      return;
    }

    toast({ title: nextPublished ? "Download published" : "Download moved to draft" });
  };

  const addEvent = async () => {
    const sort_order = (events.at(-1)?.sort_order ?? 0) + 1;
    const { data, error } = await supabase
      .from("events")
      .insert({ date: "Jan 01", title: "New school event", published: false, sort_order })
      .select()
      .single();
    if (error) {
      return toast({
        title: "Add failed",
        description: getSupabaseActionError(error, "Adding event"),
        variant: "destructive",
      });
    }
    setEvents((items) => [...items, data as EventRow]);
    await loadAll();
  };

  const addDownload = async () => {
    const sort_order = (downloads.at(-1)?.sort_order ?? 0) + 1;
    const { data, error } = await supabase
      .from("downloads")
      .insert({ name: "New Download", category: "General", published: false, sort_order })
      .select()
      .single();
    if (error) {
      return toast({
        title: "Add failed",
        description: getSupabaseActionError(error, "Adding download"),
        variant: "destructive",
      });
    }
    setDownloads((items) => [...items, data as DownloadRow]);
    await loadAll();
  };

  const removeEvent = async (id: string) => {
    const { error } = await supabase.from("events").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setEvents((items) => items.filter((i) => i.id !== id));
  };

  const removeDownload = async (id: string) => {
    const { error } = await supabase.from("downloads").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setDownloads((items) => items.filter((i) => i.id !== id));
  };

  const uploadFile = async (id: string, file: File) => {
    const path = `${id}/${Date.now()}-${file.name}`;
    const { error: upErr } = await supabase.storage.from(DOWNLOADS_BUCKET).upload(path, file, { upsert: true });
    if (upErr) return toast({ title: "Upload failed", description: upErr.message, variant: "destructive" });
    const { data: pub } = supabase.storage.from(DOWNLOADS_BUCKET).getPublicUrl(path);
    updateDownload(id, { file_name: file.name, file_url: pub.publicUrl });
  };

  const saveAll = async () => {
    setSaving(true);
    const evUps = await supabase.from("events").upsert(
      events.map((e) => ({
        id: e.id,
        date: e.date,
        title: e.title,
        published: e.published,
        sort_order: e.sort_order,
      })),
    );
    const dlUps = await supabase.from("downloads").upsert(
      downloads.map((d) => ({
        id: d.id,
        name: d.name,
        category: d.category,
        file_name: d.file_name,
        file_url: d.file_url,
        published: d.published,
        sort_order: d.sort_order,
      })),
    );
    setSaving(false);
    if (evUps.error || dlUps.error) {
      toast({
        title: "Save failed",
        description: getSupabaseActionError(evUps.error ?? dlUps.error, "Saving changes"),
        variant: "destructive",
      });
      return;
    }
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 1800);
    toast({ title: "Changes saved" });
    await loadAll();
  };

  if (authed === null) {
    return <main className="min-h-screen grid place-items-center text-muted-foreground">Loading…</main>;
  }
  if (!authed) return <SignIn />;

  return (
    <main className="min-h-screen bg-secondary/35 text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/92 backdrop-blur">
        <div className="container flex min-h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <LayoutDashboard size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">{email}</p>
              <h1 className="font-display text-2xl font-semibold text-primary">Admin Dashboard</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/admin/events-news"
              className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft transition-colors hover:bg-primary/90 md:inline-flex"
            >
              Events & News CMS
            </Link>
            <Link
              to="/"
              className="hidden rounded-full border border-primary/20 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={saveAll}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elegant disabled:opacity-60"
            >
              {savedFlash ? <Check size={16} /> : <Save size={16} />}
              {saving ? "Saving…" : savedFlash ? "Saved" : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={() => supabase.auth.signOut()}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary"
              aria-label="Sign out"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      <section className="container py-8 md:py-10">
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <Stat label="Published events" value={publishedEvents.length} icon={Calendar} section="events" onClick={() => setSearchParams({ section: "events" })} />
          <Stat label="Visible downloads" value={publishedDownloads.length} icon={Download} section="downloads" onClick={() => setSearchParams({ section: "downloads" })} />
          <Stat label="Unread messages" value={messages.filter((m) => !m.read).length} icon={Mail} section="messages" onClick={() => setSearchParams({ section: "messages" })} />
          <Stat label="New applications" value={applications.filter((a) => !a.read).length} icon={UserPlus} section="applications" onClick={() => setSearchParams({ section: "applications" })} />
          <Stat label="New admissions" value={admissions.filter((a) => !a.read).length} icon={GraduationCap} section="admissions" onClick={() => setSearchParams({ section: "admissions" })} />
          <Stat label="Alumni signups" value={alumni.filter((a) => !a.read).length} icon={Heart} section="alumni" onClick={() => setSearchParams({ section: "alumni" })} />
        </div>

        {section !== "overview" && <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/70 bg-card p-4"><div><p className="text-sm text-muted-foreground">Admin section</p><h2 className="font-display text-xl font-semibold text-primary">{sectionTitle}</h2></div><div className="flex gap-2"><button onClick={() => exportData("csv")} className="rounded-full border border-primary/20 px-4 py-2 text-sm font-semibold text-primary">Download CSV</button><button onClick={() => exportData("pdf")} className="rounded-full border border-primary/20 px-4 py-2 text-sm font-semibold text-primary">Print / Save PDF</button><button onClick={() => setSearchParams({})} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Overview</button></div></div>}

        <div className={cn("grid gap-6", section === "overview" ? "xl:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)]" : "grid-cols-1")}>
          <div className="grid gap-6">
            <section hidden={section !== "overview" && section !== "events"} className="rounded-lg border border-border/70 bg-card p-5 shadow-card md:p-6">
              <SectionTitle
                icon={Calendar}
                title="Events Calendar"
                text="Edit the dates and titles shown in the Events & News calendar. Remember to click Save Changes."
                actionLabel="Add Event"
                onAction={addEvent}
              />
              <div className="mt-5 grid gap-3">
                {events.map((item) => (
                  <div key={item.id} className="grid gap-3 rounded-lg border border-border/70 bg-background p-4 lg:grid-cols-[120px_minmax(0,1fr)_auto] lg:items-center">
                    <Field label="Date">
                      <input
                        value={item.date}
                        onChange={(e) => updateEvent(item.id, { date: e.target.value })}
                        className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus:border-accent"
                      />
                    </Field>
                    <Field label="Event title">
                      <input
                        value={item.title}
                        onChange={(e) => updateEvent(item.id, { title: e.target.value })}
                        className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus:border-accent"
                      />
                    </Field>
                    <ItemActions
                      published={item.published}
                      onToggle={() => void toggleEventPublished(item)}
                      onDelete={() => removeEvent(item.id)}
                    />
                  </div>
                ))}
                {events.length === 0 && (
                  <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    No events yet. Click "Add Event" to create one.
                  </p>
                )}
              </div>
            </section>

            <section hidden={section !== "overview" && section !== "downloads"} className="rounded-lg border border-border/70 bg-card p-5 shadow-card md:p-6">
              <SectionTitle
                icon={Download}
                title="Downloads"
                text="Upload prospectus, fee structure, newsletters, and policies. Files are stored in the downloads bucket."
                actionLabel="Add Download"
                onAction={addDownload}
              />
              <div className="mt-5 grid gap-3">
                {downloads.map((item) => (
                  <div key={item.id} className="rounded-lg border border-border/70 bg-background p-4">
                    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_160px_auto] lg:items-end">
                      <Field label="Display name">
                        <input
                          value={item.name}
                          onChange={(e) => updateDownload(item.id, { name: e.target.value })}
                          className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus:border-accent"
                        />
                      </Field>
                      <Field label="Category">
                        <input
                          value={item.category}
                          onChange={(e) => updateDownload(item.id, { category: e.target.value })}
                          className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus:border-accent"
                        />
                      </Field>
                      <ItemActions
                        published={item.published}
                        onToggle={() => void toggleDownloadPublished(item)}
                        onDelete={() => removeDownload(item.id)}
                      />
                    </div>
                    <label className="mt-3 flex cursor-pointer items-center justify-between gap-3 rounded-md border border-dashed border-accent/45 bg-accent-soft/30 px-4 py-3 text-sm text-primary transition-colors hover:bg-accent-soft">
                      <span className="flex min-w-0 items-center gap-2">
                        <Upload size={16} className="shrink-0 text-accent" />
                        <span className="truncate">{item.file_name ?? "No file uploaded"}</span>
                      </span>
                      <span className="shrink-0 font-semibold text-accent">
                        {item.file_url ? "Replace file" : "Choose file"}
                      </span>
                      <input
                        type="file"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) void uploadFile(item.id, file);
                        }}
                      />
                    </label>
                  </div>
                ))}
                {downloads.length === 0 && (
                  <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    No downloads yet. Click "Add Download" to create one.
                  </p>
                )}
              </div>
            </section>

            <section hidden={section !== "overview" && section !== "messages"} className="rounded-lg border border-border/70 bg-card p-5 shadow-card md:p-6">
              <div className="flex gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Inbox size={18} />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-primary">Contact Messages</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Inquiries submitted from the website contact form.</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                {messages.map((m) => (
                  <article key={m.id} className={cn("rounded-lg border p-4", m.read ? "border-border/70 bg-background" : "border-accent/40 bg-accent-soft/30")}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-primary">{m.name} <span className="font-normal text-muted-foreground">· {m.email}</span></p>
                        <p className="text-xs text-muted-foreground">{m.created_at ? new Date(m.created_at).toLocaleString() : ""}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => markMessageRead(m.id, !m.read)}
                          className={cn("rounded-full px-3 py-1.5 text-xs font-semibold transition-colors", m.read ? "bg-muted text-muted-foreground hover:bg-secondary" : "bg-primary text-primary-foreground")}
                        >
                          {m.read ? "Read" : "Mark read"}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMessage(m.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                          aria-label="Delete message"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 whitespace-pre-wrap text-sm text-foreground/80">{m.message}</p>
                  </article>
                ))}
                {messages.length === 0 && (
                  <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    No messages yet. Contact form submissions will appear here.
                  </p>
                )}
              </div>
            </section>

            <section hidden={section !== "overview" && section !== "applications"} className="rounded-lg border border-border/70 bg-card p-5 shadow-card md:p-6">
              <div className="flex gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <UserPlus size={18} />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-primary">Staff Applications</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Submissions from the vacancies page for teaching and non-teaching roles.</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                {applications.map((a) => (
                  (() => {
                    const qualificationDetails = parseLabeledLines(a.qualification || "");
                    const experienceDetails = parseLabeledLines(a.experience || "");
                    const applicationType = qualificationDetails["Application Type"] || "Staff Application";
                    const contactEmail = qualificationDetails.Email || "—";
                    const contactPhone = qualificationDetails.Phone || "—";
                    const role =
                      qualificationDetails["Position Applied For"] ||
                      qualificationDetails["Subject Areas"] ||
                      qualificationDetails["Major / Area of Study"] ||
                      "—";

                    return (
                      <article key={a.id} className={cn("rounded-lg border p-4", a.read ? "border-border/70 bg-background" : "border-accent/40 bg-accent-soft/30")}>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-semibold text-primary">{a.name}</p>
                            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-accent">{applicationType}</p>
                            <p className="text-xs text-muted-foreground">{a.created_at ? new Date(a.created_at).toLocaleString() : ""}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => markAppRead(a.id, !a.read)}
                              className={cn("rounded-full px-3 py-1.5 text-xs font-semibold transition-colors", a.read ? "bg-muted text-muted-foreground hover:bg-secondary" : "bg-primary text-primary-foreground")}
                            >
                              {a.read ? "Reviewed" : "Mark reviewed"}
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteApp(a.id)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                              aria-label="Delete application"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <dl className="mt-4 grid gap-2 text-sm md:grid-cols-2 xl:grid-cols-4">
                          <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Email</dt><dd className="text-foreground/85">{contactEmail}</dd></div>
                          <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Phone</dt><dd className="text-foreground/85">{contactPhone}</dd></div>
                          <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Role / Focus</dt><dd className="text-foreground/85">{role}</dd></div>
                          <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Document</dt><dd className="flex flex-wrap items-center gap-2 text-foreground/85"><span className="inline-flex min-w-0 items-center gap-1.5"><FileText size={13} className="shrink-0 text-accent" /><span className="break-all">{a.cv_file_name || "Not attached"}</span></span>{a.cv_file_name && <button type="button" onClick={() => void downloadApplicationFile(a)} className="inline-flex shrink-0 items-center gap-1 rounded-full border border-primary/20 px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"><Download size={13} />Download</button>}</dd></div>
                        </dl>
                        <div className="mt-4 grid gap-4 xl:grid-cols-2">
                          <div className="rounded-md border border-border/70 bg-card p-3">
                            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Application Summary</p>
                            <p className="mt-2 whitespace-pre-wrap text-sm text-foreground/85">{a.qualification || "—"}</p>
                          </div>
                          <div className="rounded-md border border-border/70 bg-card p-3">
                            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Experience / Notes</p>
                            <p className="mt-2 whitespace-pre-wrap text-sm text-foreground/85">{a.experience || experienceDetails["Document Bundle"] || "—"}</p>
                          </div>
                        </div>
                      </article>
                    );
                  })()
                ))}
                {applications.length === 0 && (
                  <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    No applications yet. Vacancy submissions will appear here.
                  </p>
                )}
              </div>
            </section>

            <section hidden={section !== "overview" && section !== "admissions"} className="rounded-lg border border-border/70 bg-card p-5 shadow-card md:p-6">
              <div className="flex gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <GraduationCap size={18} />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-primary">Student Admissions</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Inquiries submitted from the Student Admission Form on the website.</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                {admissions.map((a) => (
                  <article key={a.id} className={cn("rounded-lg border p-4", a.read ? "border-border/70 bg-background" : "border-accent/40 bg-accent-soft/30")}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-primary">{a.student_name} <span className="font-normal text-muted-foreground">· {a.grade}</span></p>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-accent">{a.pathway}</p>
                        <p className="text-xs text-muted-foreground">{a.created_at ? new Date(a.created_at).toLocaleString() : ""}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => markAdmissionRead(a.id, !a.read)}
                          className={cn("rounded-full px-3 py-1.5 text-xs font-semibold transition-colors", a.read ? "bg-muted text-muted-foreground hover:bg-secondary" : "bg-primary text-primary-foreground")}
                        >
                          {a.read ? "Reviewed" : "Mark reviewed"}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteAdmission(a.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                          aria-label="Delete admission"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <dl className="mt-4 grid gap-2 text-sm md:grid-cols-2 xl:grid-cols-3">
                      <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Parent / Guardian</dt><dd className="text-foreground/85">{a.parent_name}</dd></div>
                      <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Contact</dt><dd className="text-foreground/85">{a.contact}</dd></div>
                      <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Email</dt><dd className="text-foreground/85">{a.email}</dd></div>
                      <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Previous School</dt><dd className="text-foreground/85">{a.previous_school || "—"}</dd></div>
                      <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Heard About Us</dt><dd className="text-foreground/85">{a.heard_about}</dd></div>
                    </dl>
                  </article>
                ))}
                {admissions.length === 0 && (
                  <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    No admission inquiries yet. Submissions from the website will appear here.
                  </p>
                )}
              </div>
            </section>

            <section hidden={section !== "overview" && section !== "alumni"} className="rounded-lg border border-border/70 bg-card p-5 shadow-card md:p-6">
              <div className="flex gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Heart size={18} />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-primary">Alumni Association</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Submissions from the "Join Alumni Association" form.</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                {alumni.map((a) => (
                  <article key={a.id} className={cn("rounded-lg border p-4", a.read ? "border-border/70 bg-background" : "border-accent/40 bg-accent-soft/30")}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-primary">{a.full_name} {a.graduation_year && <span className="font-normal text-muted-foreground">· Class of {a.graduation_year}</span>}</p>
                        <p className="text-xs text-muted-foreground">{a.created_at ? new Date(a.created_at).toLocaleString() : ""}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => markAlumniRead(a.id, !a.read)}
                          className={cn("rounded-full px-3 py-1.5 text-xs font-semibold transition-colors", a.read ? "bg-muted text-muted-foreground hover:bg-secondary" : "bg-primary text-primary-foreground")}
                        >
                          {a.read ? "Reviewed" : "Mark reviewed"}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteAlumni(a.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                          aria-label="Delete alumni entry"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <dl className="mt-4 grid gap-2 text-sm md:grid-cols-2 xl:grid-cols-3">
                      <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Email</dt><dd className="text-foreground/85">{a.email}</dd></div>
                      <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Phone</dt><dd className="text-foreground/85">{a.phone || "—"}</dd></div>
                      <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Occupation</dt><dd className="text-foreground/85">{a.current_occupation || "—"}</dd></div>
                      <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Location</dt><dd className="text-foreground/85">{a.location || "—"}</dd></div>
                      <div className="md:col-span-2 xl:col-span-3"><dt className="text-xs uppercase tracking-wider text-muted-foreground">Support Areas</dt><dd className="text-foreground/85">{a.support_areas && a.support_areas.length ? a.support_areas.join(", ") : "—"}</dd></div>
                      {a.feedback && (
                        <div className="md:col-span-2 xl:col-span-3"><dt className="text-xs uppercase tracking-wider text-muted-foreground">Feedback</dt><dd className="whitespace-pre-wrap text-foreground/85">{a.feedback}</dd></div>
                      )}
                    </dl>
                  </article>
                ))}
                {alumni.length === 0 && (
                  <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    No alumni submissions yet. Entries from the Alumni Association form will appear here.
                  </p>
                )}
              </div>
            </section>
          </div>

          <aside hidden={section !== "overview"} className="rounded-lg border border-border/70 bg-card p-5 shadow-card md:p-6 xl:sticky xl:top-28 xl:self-start">
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                <ImagePlus size={18} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">Live Preview</p>
                <h2 className="font-display text-2xl font-semibold text-primary">Events & News</h2>
              </div>
            </div>

            <div className="grid gap-5">
              <div className="rounded-lg border border-border/70 bg-background p-5">
                <h3 className="font-display text-xl font-semibold text-primary">Events Calendar</h3>
                <ul className="mt-3 divide-y divide-border">
                  {publishedEvents.map((item) => (
                    <li key={item.id} className="flex items-center gap-4 py-3">
                      <span className="w-16 shrink-0 font-display text-xl font-semibold text-accent">{item.date}</span>
                      <span className="text-sm text-foreground/80">{item.title}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-border/70 bg-background p-5">
                <h3 className="font-display text-xl font-semibold text-primary">Downloads</h3>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                  {publishedDownloads.map((item) => (
                    <li key={item.id}>
                      <div className="flex items-center gap-3 rounded-md border border-border bg-card p-3">
                        <FileText size={17} className="shrink-0 text-accent" />
                        <span className="min-w-0 flex-1 truncate text-sm font-medium text-primary">{item.name}</span>
                        <Download size={14} className="shrink-0 text-muted-foreground" />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) toast({ title: "Sign in failed", description: error.message, variant: "destructive" });
  };

  return (
    <main className="min-h-screen grid place-items-center bg-secondary/35 px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-card">
        <div className="mb-6 flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <LayoutDashboard size={20} />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Admin</p>
            <h1 className="font-display text-2xl font-semibold text-primary">Sign in</h1>
          </div>
        </div>
        <label className="mb-3 grid gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-accent"
          />
        </label>
        <label className="mb-5 grid gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-accent"
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elegant disabled:opacity-60"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
};

const Stat = ({ label, value, icon: Icon, section, onClick }: { label: string; value: number; icon: typeof Calendar; section: string; onClick: () => void }) => (
  <Link to={`/admin?section=${section}`} onClick={(event) => { event.preventDefault(); onClick(); }} className="rounded-lg border border-border/70 bg-card p-5 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 font-display text-4xl font-semibold text-primary">{value}</p>
      </div>
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
        <Icon size={19} />
      </span>
    </div>
  </Link>
);

const SectionTitle = ({
  icon: Icon,
  title,
  text,
  actionLabel,
  onAction,
}: {
  icon: typeof Calendar;
  title: string;
  text: string;
  actionLabel: string;
  onAction: () => void;
}) => (
  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
    <div className="flex gap-3">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
        <Icon size={18} />
      </span>
      <div>
        <h2 className="font-display text-2xl font-semibold text-primary">{title}</h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </div>
    <button
      type="button"
      onClick={onAction}
      className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      <Plus size={16} />
      {actionLabel}
    </button>
  </div>
);

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="grid gap-1.5">
    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
    {children}
  </label>
);

const ItemActions = ({
  published,
  onToggle,
  onDelete,
}: {
  published: boolean;
  onToggle: () => void;
  onDelete: () => void;
}) => (
  <div className="flex items-center gap-2">
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "rounded-full px-3 py-2 text-xs font-semibold transition-colors",
        published ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-secondary",
      )}
    >
      {published ? "Published" : "Draft"}
    </button>
    <button
      type="button"
      onClick={onDelete}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
      aria-label="Delete item"
    >
      <Trash2 size={15} />
    </button>
  </div>
);

export default AdminDashboardPage;

