import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Check,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  MEDIA_BUCKET,
  supabase,
  type EventRow,
  type MediaPhotoRow,
  type MediaVideoRow,
} from "@/lib/supabaseClient";
import { toast } from "@/hooks/use-toast";
import { toYouTubeEmbed } from "@/lib/youtube";

const getError = (e: { message?: string } | null, action: string) =>
  e?.message || `${action} failed.`;

const AdminEventsNewsPage = () => {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [events, setEvents] = useState<EventRow[]>([]);
  const [videos, setVideos] = useState<MediaVideoRow[]>([]);
  const [photos, setPhotos] = useState<MediaPhotoRow[]>([]);
  const [saving, setSaving] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    document.title = "Events & News CMS | ACGSS, Eldoret";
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
    const [ev, vi, ph] = await Promise.all([
      supabase.from("events").select("*").order("sort_order", { ascending: true }),
      supabase.from("media_videos").select("*").order("sort_order", { ascending: true }),
      supabase.from("media_photos").select("*").order("sort_order", { ascending: true }),
    ]);
    if (ev.error) toast({ title: "Failed to load events", description: ev.error.message, variant: "destructive" });
    if (vi.error) toast({ title: "Failed to load videos", description: vi.error.message, variant: "destructive" });
    if (ph.error) toast({ title: "Failed to load photos", description: ph.error.message, variant: "destructive" });
    setEvents((ev.data as EventRow[]) ?? []);
    setVideos((vi.data as MediaVideoRow[]) ?? []);
    setPhotos((ph.data as MediaPhotoRow[]) ?? []);
  };

  // ------- Events -------
  const updateEvent = (id: string, patch: Partial<EventRow>) =>
    setEvents((items) => items.map((i) => (i.id === id ? { ...i, ...patch } : i)));

  const addEvent = async () => {
    const sort_order = (events.at(-1)?.sort_order ?? 0) + 1;
    const { data, error } = await supabase
      .from("events")
      .insert({ date: "Jan 01", title: "New school event", description: "", published: false, sort_order })
      .select()
      .single();
    if (error) return toast({ title: "Add failed", description: error.message, variant: "destructive" });
    setEvents((items) => [...items, data as EventRow]);
  };

  const removeEvent = async (id: string) => {
    const { error } = await supabase.from("events").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setEvents((items) => items.filter((i) => i.id !== id));
  };

  const toggleEventPublished = async (item: EventRow) => {
    const next = !item.published;
    updateEvent(item.id, { published: next });
    const { error } = await supabase.from("events").update({ published: next }).eq("id", item.id);
    if (error) {
      updateEvent(item.id, { published: item.published });
      toast({ title: "Publish update failed", description: error.message, variant: "destructive" });
    }
  };

  // ------- Videos -------
  const updateVideo = (id: string, patch: Partial<MediaVideoRow>) =>
    setVideos((items) => items.map((i) => (i.id === id ? { ...i, ...patch } : i)));

  const addVideo = async () => {
    const sort_order = (videos.at(-1)?.sort_order ?? 0) + 1;
    const { data, error } = await supabase
      .from("media_videos")
      .insert({
        title: "New Video",
        description: "",
        youtube_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        published: false,
        sort_order,
      })
      .select()
      .single();
    if (error) return toast({ title: "Add failed", description: error.message, variant: "destructive" });
    setVideos((items) => [...items, data as MediaVideoRow]);
  };

  const removeVideo = async (id: string) => {
    const { error } = await supabase.from("media_videos").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setVideos((items) => items.filter((i) => i.id !== id));
  };

  const toggleVideoPublished = async (item: MediaVideoRow) => {
    const next = !item.published;
    updateVideo(item.id, { published: next });
    const { error } = await supabase.from("media_videos").update({ published: next }).eq("id", item.id);
    if (error) {
      updateVideo(item.id, { published: item.published });
      toast({ title: "Publish update failed", description: error.message, variant: "destructive" });
    }
  };

  // ------- Photos -------
  const updatePhoto = (id: string, patch: Partial<MediaPhotoRow>) =>
    setPhotos((items) => items.map((i) => (i.id === id ? { ...i, ...patch } : i)));

  const addPhoto = async () => {
    const sort_order = (photos.at(-1)?.sort_order ?? 0) + 1;
    const { data, error } = await supabase
      .from("media_photos")
      .insert({ caption: "New photo", alt_text: "", published: false, sort_order })
      .select()
      .single();
    if (error) return toast({ title: "Add failed", description: error.message, variant: "destructive" });
    setPhotos((items) => [...items, data as MediaPhotoRow]);
  };

  const removePhoto = async (id: string) => {
    const photo = photos.find((p) => p.id === id);
    const { error } = await supabase.from("media_photos").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    if (photo?.file_path) {
      await supabase.storage.from(MEDIA_BUCKET).remove([photo.file_path]);
    }
    setPhotos((items) => items.filter((i) => i.id !== id));
  };

  const togglePhotoPublished = async (item: MediaPhotoRow) => {
    const next = !item.published;
    updatePhoto(item.id, { published: next });
    const { error } = await supabase.from("media_photos").update({ published: next }).eq("id", item.id);
    if (error) {
      updatePhoto(item.id, { published: item.published });
      toast({ title: "Publish update failed", description: error.message, variant: "destructive" });
    }
  };

  const uploadPhoto = async (id: string, file: File) => {
    const path = `photos/${id}/${Date.now()}-${file.name}`;
    const { error: upErr } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(path, file, { upsert: true, contentType: file.type });
    if (upErr) return toast({ title: "Upload failed", description: upErr.message, variant: "destructive" });
    const { data: pub } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
    updatePhoto(id, { image_url: pub.publicUrl, file_path: path });
  };

  const saveAll = async () => {
    setSaving(true);
    const evUps = await supabase.from("events").upsert(
      events.map((e) => ({
        id: e.id,
        date: e.date,
        title: e.title,
        description: e.description ?? "",
        published: e.published,
        sort_order: e.sort_order,
      })),
    );
    const viUps = await supabase.from("media_videos").upsert(
      videos.map((v) => ({
        id: v.id,
        title: v.title,
        description: v.description ?? "",
        youtube_url: v.youtube_url,
        published: v.published,
        sort_order: v.sort_order,
      })),
    );
    const phUps = await supabase.from("media_photos").upsert(
      photos.map((p) => ({
        id: p.id,
        caption: p.caption,
        alt_text: p.alt_text ?? "",
        image_url: p.image_url,
        file_path: p.file_path,
        published: p.published,
        sort_order: p.sort_order,
      })),
    );
    setSaving(false);
    const err = evUps.error || viUps.error || phUps.error;
    if (err) {
      toast({ title: "Save failed", description: getError(err, "Saving"), variant: "destructive" });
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
            <Link
              to="/admin"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary"
              aria-label="Back to main dashboard"
            >
              <ArrowLeft size={16} />
            </Link>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <LayoutDashboard size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">{email}</p>
              <h1 className="font-display text-2xl font-semibold text-primary">Events & News CMS</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/events-news"
              target="_blank"
              className="hidden rounded-full border border-primary/20 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
            >
              View Page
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

      <section className="container py-8 md:py-10 grid gap-6">
        {/* EVENTS */}
        <section className="rounded-lg border border-border/70 bg-card p-5 shadow-card md:p-6">
          <SectionTitle
            icon={Calendar}
            title="Events Calendar"
            text="Manage Upcoming Events shown on the homepage and the Events & News page."
            actionLabel="Add Event"
            onAction={addEvent}
          />
          <div className="mt-5 grid gap-3">
            {events.map((item) => (
              <div key={item.id} className="grid gap-3 rounded-lg border border-border/70 bg-background p-4 lg:grid-cols-[120px_minmax(0,1fr)_minmax(0,1.4fr)_auto] lg:items-start">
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
                <Field label="Description (Events & News page)">
                  <textarea
                    value={item.description ?? ""}
                    onChange={(e) => updateEvent(item.id, { description: e.target.value })}
                    rows={2}
                    className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus:border-accent"
                  />
                </Field>
                <ItemActions
                  published={item.published}
                  onToggle={() => void toggleEventPublished(item)}
                  onDelete={() => removeEvent(item.id)}
                  confirmTitle="Delete this event?"
                  confirmDescription={`"${item.title}" will be permanently removed from the site and admin.`}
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

        {/* VIDEOS */}
        <section className="rounded-lg border border-border/70 bg-card p-5 shadow-card md:p-6">
          <SectionTitle
            icon={Video}
            title="Media Gallery (YouTube)"
            text="Paste any YouTube link (watch, share, embed, or shorts) — it will be auto-converted to an embed."
            actionLabel="Add Video"
            onAction={addVideo}
          />
          <div className="mt-5 grid gap-3">
            {videos.map((item) => {
              const embed = toYouTubeEmbed(item.youtube_url);
              return (
                <div key={item.id} className="grid gap-3 rounded-lg border border-border/70 bg-background p-4 lg:grid-cols-[260px_minmax(0,1fr)_auto] lg:items-start">
                  <div className="aspect-video w-full rounded-md overflow-hidden bg-muted">
                    {embed ? (
                      <iframe
                        src={embed}
                        title={item.title}
                        className="w-full h-full"
                        allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div className="w-full h-full grid place-items-center text-muted-foreground text-xs">
                        Add a YouTube URL to preview
                      </div>
                    )}
                  </div>
                  <div className="grid gap-3">
                    <Field label="Title">
                      <input
                        value={item.title}
                        onChange={(e) => updateVideo(item.id, { title: e.target.value })}
                        className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus:border-accent"
                      />
                    </Field>
                    <Field label="YouTube URL">
                      <input
                        value={item.youtube_url}
                        onChange={(e) => updateVideo(item.id, { youtube_url: e.target.value })}
                        placeholder="https://www.youtube.com/watch?v=..."
                        className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus:border-accent"
                      />
                    </Field>
                    <Field label="Description">
                      <textarea
                        value={item.description ?? ""}
                        onChange={(e) => updateVideo(item.id, { description: e.target.value })}
                        rows={2}
                        className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus:border-accent"
                      />
                    </Field>
                  </div>
                  <ItemActions
                    published={item.published}
                    onToggle={() => void toggleVideoPublished(item)}
                    onDelete={() => removeVideo(item.id)}
                    confirmTitle="Delete this video?"
                    confirmDescription={`"${item.title}" will be removed from the Events & News page. This cannot be undone.`}
                  />
                </div>
              );
            })}
            {videos.length === 0 && (
              <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                No videos yet. Click "Add Video" to embed your first YouTube clip.
              </p>
            )}
          </div>
        </section>

        {/* PHOTOS */}
        <section className="rounded-lg border border-border/70 bg-card p-5 shadow-card md:p-6">
          <SectionTitle
            icon={ImageIcon}
            title="Photo Highlights"
            text="Upload images to display in the Photo Highlights grid on the Events & News page."
            actionLabel="Add Photo"
            onAction={addPhoto}
          />
          <div className="mt-5 grid gap-3">
            {photos.map((item) => (
              <div key={item.id} className="grid gap-3 rounded-lg border border-border/70 bg-background p-4 lg:grid-cols-[200px_minmax(0,1fr)_auto] lg:items-start">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-muted">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.alt_text ?? item.caption} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full grid place-items-center text-muted-foreground/60">
                      <ImageIcon size={28} />
                    </div>
                  )}
                </div>
                <div className="grid gap-3">
                  <Field label="Caption">
                    <input
                      value={item.caption}
                      onChange={(e) => updatePhoto(item.id, { caption: e.target.value })}
                      className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus:border-accent"
                    />
                  </Field>
                  <Field label="Alt text (accessibility)">
                    <input
                      value={item.alt_text ?? ""}
                      onChange={(e) => updatePhoto(item.id, { alt_text: e.target.value })}
                      className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus:border-accent"
                    />
                  </Field>
                  <label className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-primary/20 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                    <Upload size={14} />
                    {item.image_url ? "Replace image" : "Upload image"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void uploadPhoto(item.id, file);
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>
                <ItemActions
                  published={item.published}
                  onToggle={() => void togglePhotoPublished(item)}
                  onDelete={() => removePhoto(item.id)}
                  confirmTitle="Delete this photo?"
                  confirmDescription={`"${item.caption}" and its uploaded image will be permanently removed.`}
                />
              </div>
            ))}
            {photos.length === 0 && (
              <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                No photos yet. Click "Add Photo" then upload an image.
              </p>
            )}
          </div>
        </section>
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
  confirmTitle = "Delete this item?",
  confirmDescription = "This action cannot be undone.",
}: {
  published: boolean;
  onToggle: () => void;
  onDelete: () => void;
  confirmTitle?: string;
  confirmDescription?: string;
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
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
          aria-label="Delete item"
        >
          <Trash2 size={15} />
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{confirmTitle}</AlertDialogTitle>
          <AlertDialogDescription>{confirmDescription}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onDelete}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </div>
);

export default AdminEventsNewsPage;
