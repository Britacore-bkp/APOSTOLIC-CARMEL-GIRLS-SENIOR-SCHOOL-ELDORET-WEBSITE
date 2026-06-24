// Convert any YouTube URL (watch, share, embed, shorts) into an /embed/ URL.
export const toYouTubeEmbed = (url: string): string => {
  if (!url) return "";
  const trimmed = url.trim();

  // Already an embed url
  if (/youtube\.com\/embed\//i.test(trimmed)) return trimmed;

  // Try parsing the URL
  try {
    const u = new URL(trimmed);
    const host = u.hostname.replace(/^www\./, "");

    // youtu.be/<id>
    if (host === "youtu.be") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      if (id) return `https://www.youtube.com/embed/${id}`;
    }

    // youtube.com/watch?v=<id>
    if (host.endsWith("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;

      // youtube.com/shorts/<id> or /live/<id>
      const parts = u.pathname.split("/").filter(Boolean);
      if (parts[0] === "shorts" || parts[0] === "live") {
        if (parts[1]) return `https://www.youtube.com/embed/${parts[1]}`;
      }
    }
  } catch {
    // not a URL — fall through
  }

  // Last resort: if input looks like an 11-char video id
  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) {
    return `https://www.youtube.com/embed/${trimmed}`;
  }

  return trimmed;
};
