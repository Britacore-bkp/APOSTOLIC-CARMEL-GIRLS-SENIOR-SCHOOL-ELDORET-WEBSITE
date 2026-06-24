import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabaseClient";

const supportOptions = [
  "Mentorship",
  "Financial Contribution",
  "Career Talks",
  "Internships / Job Placements",
  "Events & Reunions",
  "Other",
];

const AlumniAssociationPage = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    graduation_year: "",
    current_occupation: "",
    location: "",
    feedback: "",
    support_other: "",
  });
  const [supports, setSupports] = useState<string[]>([]);

  useEffect(() => {
    document.title = "Join Alumni Association | ACGSS, Eldoret";
  }, []);

  const toggleSupport = (label: string) =>
    setSupports((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label],
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.email.trim()) {
      toast({ title: "Missing information", description: "Name and email are required." });
      return;
    }
    setSubmitting(true);
    const support_areas = [
      ...supports,
      ...(form.support_other.trim() ? [`Other: ${form.support_other.trim()}`] : []),
    ];
    const { error } = await supabase.from("alumni_association").insert({
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      graduation_year: form.graduation_year.trim() || null,
      current_occupation: form.current_occupation.trim() || null,
      location: form.location.trim() || null,
      feedback: form.feedback.trim() || null,
      support_areas,
    });
    setSubmitting(false);
    if (error) {
      toast({ title: "Submission failed", description: error.message });
      return;
    }
    toast({
      title: "Welcome to the Alumni Association",
      description: "Thank you — we've received your details and will be in touch.",
    });
    setTimeout(() => navigate("/alumni"), 800);
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Alumni Association"
        title="Join the ACGSS, Eldoret Alumni Association."
        text="Reconnect with classmates, share your story, and help shape the next generation of Carmelite women."
      />
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border rounded-2xl p-6 md:p-10 shadow-sm">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <Label htmlFor="full_name">Full Name *</Label>
                <Input id="full_name" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="graduation_year">Graduation Year</Label>
                <Input id="graduation_year" placeholder="e.g. 2018" value={form.graduation_year} onChange={(e) => setForm({ ...form, graduation_year: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="current_occupation">Current Occupation</Label>
                <Input id="current_occupation" value={form.current_occupation} onChange={(e) => setForm({ ...form, current_occupation: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="City, Country" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
            </div>

            <div>
              <Label htmlFor="feedback">Your feedback or memories of ACGSS, Eldoret</Label>
              <Textarea id="feedback" rows={4} value={form.feedback} onChange={(e) => setForm({ ...form, feedback: e.target.value })} />
            </div>

            <div>
              <Label className="mb-3 block">How would you like to support the school?</Label>
              <div className="grid sm:grid-cols-2 gap-3">
                {supportOptions.map((opt) => (
                  <label key={opt} className="flex items-center gap-3 text-sm cursor-pointer">
                    <Checkbox checked={supports.includes(opt)} onCheckedChange={() => toggleSupport(opt)} />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
              {supports.includes("Other") && (
                <Input
                  className="mt-3"
                  placeholder="Tell us how you'd like to support"
                  value={form.support_other}
                  onChange={(e) => setForm({ ...form, support_other: e.target.value })}
                />
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:shadow-elegant transition-all disabled:opacity-60"
            >
              {submitting ? "Submitting…" : "Submit"}
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default AlumniAssociationPage;
