import { useState } from "react";
import { Phone, Send, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { useReveal } from "@/hooks/useReveal";
import { supabase } from "@/lib/supabaseClient";

const GRADES = ["Grade 10", "Grade 11", "Grade 12"];
const PATHWAYS = ["STEM", "Social Sciences", "Arts & Sports Science"];
const HEARD_ABOUT = [
  "Word of Mouth",
  "TikTok",
  "Instagram",
  "Facebook",
  "School Website",
  "Direct Marketing",
];

export const Admissions = () => {
  const ref = useReveal<HTMLDivElement>();
  const [form, setForm] = useState({
    student: "",
    parent: "",
    contact: "",
    email: "",
    school: "",
    grade: "",
    pathway: PATHWAYS[0],
    heard: "",
  });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from("admissions").insert({
      student_name: form.student.trim(),
      parent_name: form.parent.trim(),
      contact: form.contact.trim(),
      email: form.email.trim(),
      previous_school: form.school.trim() || null,
      grade: form.grade,
      pathway: form.pathway,
      heard_about: form.heard,
    });
    setLoading(false);
    if (error) {
      toast.error("Could not submit. Please try again.");
      return;
    }
    toast.success("Application received! Our admissions team will be in touch shortly.");
    setForm({ student: "", parent: "", contact: "", email: "", school: "", grade: "", pathway: PATHWAYS[0], heard: "" });
  };

  return (
    <section id="admissions" className="py-24 md:py-32 bg-secondary/40">
      <div ref={ref} className="container reveal">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 md:p-6 rounded-2xl bg-gradient-to-r from-accent to-accent/80 text-accent-foreground shadow-card mb-12">
          <div className="flex items-center gap-3">
            <AlertCircle size={22} />
            <div>
              <p className="font-display text-lg md:text-xl font-semibold">Limited Vacancies Available</p>
              <p className="text-sm opacity-90">Applications for the upcoming intake are now open.</p>
            </div>
          </div>
          <a
            href="tel:0112247770"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-accent font-medium hover:shadow-elegant transition-all"
          >
            <Phone size={16} /> 0112 247 770
          </a>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <span className="text-base font-semibold tracking-widest uppercase text-accent">Admissions</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
              Begin your daughter's Carmelite journey.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Complete the form and our admissions office will guide you through the next steps —
              campus tour, interview, and enrolment.
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <p className="text-foreground/80"><span className="font-semibold text-primary">Phone:</span> 0112 247 770</p>
              <p className="text-foreground/80"><span className="font-semibold text-primary">Email:</span> apcarmelrc@gmail.com</p>
              <p className="text-foreground/80"><span className="font-semibold text-primary">Address:</span> P.O Box 1656-30100, Eldoret</p>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="lg:col-span-3 bg-card rounded-2xl shadow-card p-8 md:p-10 border border-border/60"
          >
            <h3 className="font-display text-2xl font-semibold text-primary mb-6">Student Admission Form</h3>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Student Name" value={form.student} onChange={(v) => setForm({ ...form, student: v })} placeholder="Full name" />
              <Field label="Parent / Guardian" value={form.parent} onChange={(v) => setForm({ ...form, parent: v })} placeholder="Full name" />
              <Field label="Contact" value={form.contact} onChange={(v) => setForm({ ...form, contact: v })} placeholder="07XX XXX XXX" />
              <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="parent@example.com" />
              <Field label="Previous School" value={form.school} onChange={(v) => setForm({ ...form, school: v })} placeholder="Junior school name" />
              <Select label="Grade" value={form.grade} onChange={(v) => setForm({ ...form, grade: v })} options={GRADES} placeholder="Select grade" />
              <Select label="Preferred Pathway" value={form.pathway} onChange={(v) => setForm({ ...form, pathway: v })} options={PATHWAYS} />
              <Select label="Where did you hear about us?" value={form.heard} onChange={(v) => setForm({ ...form, heard: v })} options={HEARD_ABOUT} placeholder="Select an option" />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 hover:shadow-elegant disabled:opacity-60 transition-all duration-300"
            >
              {loading ? "Submitting..." : "Submit Application"}
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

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
    <label className="text-sm font-medium text-foreground/80">{label}</label>
    <input
      required
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="mt-2 w-full h-12 px-4 rounded-lg bg-background border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
    />
  </div>
);

const Select = ({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
}) => (
  <div>
    <label className="text-sm font-medium text-foreground/80">{label}</label>
    <select
      required
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="mt-2 w-full h-12 px-4 rounded-lg bg-background border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  </div>
);
