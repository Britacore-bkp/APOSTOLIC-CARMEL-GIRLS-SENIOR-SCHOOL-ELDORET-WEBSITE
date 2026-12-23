import { useState } from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabaseClient";

const XIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21l-6.51 7.44L22 22h-6.39l-5-6.54L4.86 22H2.1l6.96-7.95L2 2h6.51l4.52 5.97L18.244 2zm-2.24 18h1.74L7.94 4H6.1l9.904 16z"/></svg>
);
const TikTokIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.66a8.16 8.16 0 0 0 4.77 1.52V6.69h-1.84z"/></svg>
);

const downloads = [
  { label: "School Prospectus", href: "/admissions" },
  { label: "Fee Structure 2026", href: "/admissions" },
  { label: "Latest Newsletter", href: "/#events" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export const Footer = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setLoading(false);
    if (error) {
      toast.error("Could not send message. Please try again.");
      return;
    }
    toast.success("Message sent! We'll be in touch within 24 hours.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[linear-gradient(0deg,hsl(30_42%_20%)_0%,hsl(32_38%_24%)_22%,hsl(87_30%_27%)_56%,hsl(150_40%_20%)_100%)] text-primary-foreground"
    >
      <MountainTop />
      <MountainContours />

      <div className="container relative z-10 pb-16 pt-28 md:pb-20 md:pt-32">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
          <div className="lg:col-span-2">
            <span className="text-base font-semibold tracking-widest uppercase text-accent">Get in Touch</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight">
              We'd love to hear from you.
            </h2>
            <p className="mt-5 text-primary-foreground/75 leading-relaxed">
              Schedule a tour, request information, ask about admissions, or connect with the school office.
            </p>

            <address className="not-italic mt-8 space-y-4 text-sm text-primary-foreground/75">
              <InfoRow icon={MapPin} text="Racecourse, Eldoret · P.O Box 1656-30100" />
              <InfoRow icon={Phone} text="0112 247 770" />
              <InfoRow icon={Mail} text="apcarmelrc@gmail.com" />
            </address>

            <div className="flex gap-3 mt-7">
              {[
                { Icon: Facebook, label: "Facebook", href: "https://www.facebook.com/share/1Cx8ca4gkq/" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: TikTokIcon, label: "TikTok", href: "https://www.tiktok.com/@apostoliccarmel_eldoret?_r=1&_t=ZS-9CSV0q7YeXA" },
                { Icon: XIcon, label: "X" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href ?? "#"}
                  target={href ? "_blank" : undefined}
                  rel={href ? "noreferrer" : undefined}
                  className="w-10 h-10 rounded-full border border-white/15 inline-flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-300"
                  aria-label={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-3 rounded-2xl bg-white/8 border border-white/10 p-6 md:p-8 backdrop-blur">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Jane Doe" />
              <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="jane@example.com" />
            </div>
            <div className="mt-5">
              <label className="text-sm font-medium text-primary-foreground/80">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-2 w-full px-4 py-3 rounded-lg bg-white text-foreground border border-white/20 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all resize-none"
                placeholder="How can we help?"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" disabled={loading} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-accent-foreground font-medium hover:shadow-elegant disabled:opacity-60 transition-all duration-300">
                {loading ? "Sending..." : "Send Message"} <Send size={16} />
              </button>
              <a
                href="https://wa.me/254112247770"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-medium hover:shadow-elegant transition-all"
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
          </form>
        </div>

        <div className="mt-10 rounded-2xl overflow-hidden border border-white/10 shadow-hero bg-white/5">
          <iframe
            title="ACGSS, Eldoret location"
            src="https://www.google.com/maps?q=Apostolic%20Carmel%20Girls%20Secondary%20School%20Racecourse%20Eldoret%20Kenya&output=embed"
            className="w-full h-[280px] md:h-[360px] border-0"
            loading="lazy"
          />
        </div>

        <MountainDivider className="mt-14 mb-10" />

        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-3 font-display text-2xl font-semibold leading-tight">
              <span className="w-12 h-12 inline-flex items-center justify-center shrink-0">
                <img
                  src="/logo.png"
                  alt="Apostolic Carmel Girls' Senior School, Eldoret logo"
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </span>
              <span>
                ACGSS, Eldoret<span className="text-accent">.</span>
                <span className="block text-[10px] tracking-[0.2em] uppercase font-sans font-medium opacity-70 mt-1">
                  Girls' Senior School
                </span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed italic font-serif-alt">
              "Seeking the Heights" - empowering young women in faith, learning, and service.
            </p>
          </div>

          <FooterList title="Explore" items={[
            { label: "About", href: "/#about" },
            { label: "Learning Pathways", href: "/admissions#pathways" },
            { label: "Admissions", href: "/admissions" },
            { label: "Life at ACGSS", href: "/life-at-carmel" },
            { label: "Virtual Tour", href: "/virtual-tour" },
          ]} />

          <FooterList title="Community" items={[
            { label: "Our Staff", href: "/staff" },
            { label: "Alumni", href: "/alumni" },
            { label: "Events & News", href: "/#events" },
            { label: "Join Community", href: "/staff" },
          ]} />

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Downloads</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/70">
              {downloads.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="hover:text-accent transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <MountainDivider className="mt-10 mb-8 opacity-70" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Apostolic Carmel Girls' Senior School, Eldoret. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const MountainTop = () => (
  <svg
    className="absolute inset-x-0 top-0 h-24 w-full text-background md:h-28"
    viewBox="0 0 1440 130"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      fill="currentColor"
      d="M0 0H1440V46C1336 34 1271 34 1191 58C1089 88 1009 47 907 68C787 93 713 48 603 70C496 91 425 57 326 73C218 91 143 60 0 76V0Z"
    />
    <path
      d="M0 82C126 61 204 94 326 74C430 57 503 90 606 70C714 49 789 94 906 68C1011 45 1091 87 1192 58C1274 35 1346 38 1440 50"
      fill="none"
      stroke="hsl(var(--accent))"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.65"
    />
  </svg>
);

const MountainContours = () => (
  <svg
    className="pointer-events-none absolute inset-x-0 top-20 h-[620px] w-full text-white opacity-[0.08]"
    viewBox="0 0 1440 620"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M-40 126C98 78 183 190 319 134C457 77 541 184 681 121C822 57 909 181 1049 126C1184 74 1272 148 1480 88" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <path d="M-60 246C92 180 189 305 339 239C486 174 582 294 731 224C889 151 992 287 1142 214C1273 151 1369 207 1500 166" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <path d="M-40 365C115 296 228 421 378 354C528 287 630 414 789 337C943 263 1032 394 1191 326C1311 275 1409 319 1480 292" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <path d="M-70 487C84 428 203 540 354 475C512 407 622 542 785 462C936 389 1051 507 1201 445C1331 390 1408 428 1510 397" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

const MountainDivider = ({ className = "" }: { className?: string }) => (
  <div className={className} aria-hidden="true">
    <svg className="h-8 w-full text-white/15" viewBox="0 0 1200 52" preserveAspectRatio="none">
      <path
        d="M0 34C80 20 118 30 178 28C246 26 282 16 346 27C424 40 472 27 542 22C616 17 660 35 738 31C816 27 858 15 934 27C1012 39 1062 24 1128 20C1164 18 1188 20 1200 22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0 44C86 34 132 43 204 38C286 33 328 28 405 39C486 50 535 35 610 33C690 31 731 45 811 40C895 34 935 29 1014 39C1094 49 1142 34 1200 31"
        fill="none"
        stroke="hsl(var(--accent))"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
    </svg>
  </div>
);

const Field = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) => (
  <div>
    <label className="text-sm font-medium text-primary-foreground/80">{label}</label>
    <input
      required
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="mt-2 w-full h-12 px-4 rounded-lg bg-white text-foreground border border-white/20 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
    />
  </div>
);

const InfoRow = ({ icon: Icon, text }: { icon: React.ElementType; text: string }) => (
  <p className="flex gap-3 items-start">
    <Icon size={18} className="text-accent mt-0.5 shrink-0" />
    <span>{text}</span>
  </p>
);

const FooterList = ({ title, items }: { title: string; items: { label: string; href: string }[] }) => (
  <div>
    <h4 className="font-display text-lg font-semibold mb-4">{title}</h4>
    <ul className="space-y-2.5 text-sm text-primary-foreground/70">
      {items.map((item) => (
        <li key={item.label}>
          <Link to={item.href} className="hover:text-accent transition-colors">{item.label}</Link>
        </li>
      ))}
    </ul>
  </div>
);
