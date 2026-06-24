import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Send, Upload, Users } from "lucide-react";
import { toast } from "sonner";
import { FloatingImageCardStack, type FloatingImageCard } from "@/components/FloatingImageCardStack";
import { useReveal } from "@/hooks/useReveal";
import { supabase, DOWNLOADS_BUCKET } from "@/lib/supabaseClient";
import principal from "@/assets/Principal.jpg";
import deputyPrincipal from "@/assets/staff/IMG_20260515_094921_674.jpg.jpeg";

const categories = [
  { label: "Academic Staff", desc: "Subject specialists across all pathways." },
  { label: "Pastoral Care", desc: "Counsellors and chaplains supporting every student." },
  { label: "Boarding Mistresses", desc: "Caring guardians of our boarding community." },
  { label: "Support Staff", desc: "Administration, catering, and grounds teams." },
];

const leadershipMessages = [
  {
    title: "Message from the Principal",
    role: "Principal",
    name: "Sister Joanita AC",
    image: principal,
    imageAlt: "Principal of Apostolic Carmel Girls' Senior School, Eldoret",
    accent: "accent",
    paragraphs: [
      "To step into Apostolic Carmel Girls' Senior School, Eldoret is to enter a sanctuary of hope. We believe that every girl who walks through our gates is a sacred trust, a spark of potential that, with the right prayer, guidance, and academic rigor, will grow into a flame that lights up the world.",
      'Our philosophy is simple yet profound, we do not just educate the mind, we nurture the soul. In an ever-changing world, we provide our girls with an anchor of timeless values and a sail of modern excellence. Here, "Empowerment" is not just a buzzword; it is the quiet confidence in a student\'s eyes when she solves a complex equation, the courage in her voice when she leads a prayer, and the kindness in her heart when she lifts a sister who has fallen.',
      "As you explore this website, you are not just looking at a school; you are looking at a legacy in the making. We are committed to shaping women who are academically brilliant, emotionally resilient, and spiritually grounded. We invite you to join us in this beautiful mission of molding the leaders, mothers, and visionaries of tomorrow.",
    ],
  },
  {
    title: "Message from the Deputy Principal",
    role: "Deputy Principal",
    name: "Sr. Lindah",
    image: deputyPrincipal,
    imageAlt: "Deputy Principal of Apostolic Carmel Girls' Senior School, Eldoret",
    accent: "primary",
    paragraphs: [
      'The Senior Secondary years are a season of "becoming." It is that delicate, beautiful time when a girl discovers the weight of her own voice and the strength of her own wings. At ACGSS, Eldoret, we consider it our highest honor to be the wind beneath those wings.',
      "We understand that true education happens in the space between the lessons. It's found in the sisterhood formed during late-night study sessions, the discipline learned on the sports field, and the empathy developed through community service. Our curriculum is designed to challenge the intellect, but our culture is designed to cherish the person.",
      "To our dear students: Your dreams are the blueprints of a future we cannot yet see, but we believe in. Never be afraid to fail, for every stumble is just a lesson in how to rise with more grace. To our parents: Thank you for the sacrifice you make to give your daughters the gift of a ACGSS education. We do not take your trust lightly.",
      "As you navigate our site, may you feel the warmth of our community and the depth of our commitment to every girl's unique story.",
    ],
  },
];

const staffGalleryImages = import.meta.glob("/src/assets/staff/*.{jpg,jpeg,png,webp}", {
  import: "default",
  query: "?url",
}) as Record<string, () => Promise<string>>;

const nonTeachingPositions = [
  "Cook/Chef",
  "Groundsman",
  "Security Officer",
  "Science Lab Technician",
  "ICT Technician",
  "Matron/Housekeeper",
  "School Nurse",
  "Secretarial/Clerk",
  "Accountant/Bursar",
  "Librarian",
];

const kenyaCounties = [
  "Baringo",
  "Bomet",
  "Bungoma",
  "Busia",
  "Elgeyo-Marakwet",
  "Embu",
  "Garissa",
  "Homa Bay",
  "Isiolo",
  "Kajiado",
  "Kakamega",
  "Kericho",
  "Kiambu",
  "Kilifi",
  "Kirinyaga",
  "Kisii",
  "Kisumu",
  "Kitui",
  "Kwale",
  "Laikipia",
  "Lamu",
  "Machakos",
  "Makueni",
  "Mandera",
  "Marsabit",
  "Meru",
  "Migori",
  "Mombasa",
  "Murang'a",
  "Nairobi",
  "Nakuru",
  "Nandi",
  "Narok",
  "Nyamira",
  "Nyandarua",
  "Nyeri",
  "Samburu",
  "Siaya",
  "Taita-Taveta",
  "Tana River",
  "Tharaka-Nithi",
  "Trans Nzoia",
  "Turkana",
  "Uasin Gishu",
  "Vihiga",
  "Wajir",
  "West Pokot",
];

const degreeOptions = ["Bachelor's", "Master's", "Doctorate", "Diploma", "Certificate"];
const teachingExperienceOptions = ["0-1 years", "2-4 years", "5-7 years", "8-12 years", "13+ years"];

const staffGalleryDetails = [
  { label: "School teaching  staff", chip: "faculty" },
  { label: "School teaching  staff", chip: "faculty" },
  { label: "School teaching  staff", chip: "faculty" },
  { label: "School teaching  staff", chip: "faculty" },
  { label: "School teaching  staff", chip: "faculty" },
  { label: "Sr. Joanita ", chip: "AC-School Principal" },
  { label: "Sr. Joanita", chip: "AC-School Principal" },
  { label: "Sr. Lindah  ", chip: "Deputy principal" },
  { label: "Sr. Lindah", chip: "Deputy principal" },
  { label: "Sr. Lindah", chip: "Deputy principal" },
  { label: "Support staff", chip: "Support staff" },
  { label: "Sr. Joanita AC with the support staff", chip: "support staff" },
];

const excludedStaffGalleryImage = "/src/assets/staff/IMG_20260515_092959_362.jpg.jpeg";

const loadStaffGalleryCards = async (): Promise<FloatingImageCard[]> => {
  const galleryEntries = Object.entries(staffGalleryImages)
    .sort(([a], [b]) => a.localeCompare(b))
    .filter(([path]) => path !== excludedStaffGalleryImage);

  const entries = await Promise.all(
    galleryEntries.map(async ([, loadImage], index) => {
      const details = staffGalleryDetails[index] ?? {
        label: `Staff Member ${String(index + 1).padStart(2, "0")}`,
        chip: "Staff",
      };

      return {
        src: await loadImage(),
        label: details.label,
        chip: details.chip,
        alt: `${details.label}, ${details.chip}`,
      };
    })
  );

  return entries;
};

export const Staff = () => {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="staff" className="py-24 md:py-32 bg-background">
      <div ref={ref} className="container reveal">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-elegant">
            <img
              src={principal}
              alt="Headteacher of Apostolic Carmel Girls' Senior School, Eldoret"
              width={1200}
              height={900}
              loading="lazy"
              className="w-full h-[440px] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/95 to-transparent p-7 text-white">
              <p className="text-xs font-medium tracking-widest uppercase text-accent">School principal</p>
              <h3 className="mt-2 font-display text-3xl font-semibold">Sister Joanita AC</h3>
              <p className="mt-2 text-sm text-white/80 max-w-md">
                Guiding a committed team of teachers, mentors, and support staff.
              </p>
            </div>
          </div>

          <div>
            <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">Our Staff</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
              Led with care, taught with purpose.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Our staff community brings together academic excellence, pastoral care, and the Carmelite
              spirit of service that shapes daily school life.
            </p>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Meet the leadership team and read their messages on the full staff page.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {categories.slice(0, 4).map((c) => (
                <div key={c.label} className="p-5 rounded-xl bg-card border border-border/60">
                  <div className="w-9 h-9 rounded-full bg-accent-soft text-accent inline-flex items-center justify-center mb-3">
                    <GraduationCap size={16} />
                  </div>
                  <p className="font-medium text-primary">{c.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{c.desc}</p>
                </div>
              ))}
            </div>

            <Link
              to="/staff"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 hover:shadow-elegant transition-all duration-300"
            >
              View More
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export const StaffDirectory = () => {
  const ref = useReveal<HTMLDivElement>();
  const [staffGalleryCards, setStaffGalleryCards] = useState<FloatingImageCard[]>([]);

  useEffect(() => {
    let active = true;

    loadStaffGalleryCards().then((cards) => {
      if (active) setStaffGalleryCards(cards);
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div ref={ref} className="container reveal">
        <div className="lg:col-span-3">
          <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">Our Staff</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
            A community of educators and mentors.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
            The school is supported by teachers, boarding staff, pastoral teams, administrators,
            and service teams working together for each learner&apos;s growth.
          </p>

          <div className="mt-12">
            <span className="text-base font-semibold tracking-widest uppercase text-accent">
              School Leadership
            </span>
            <h3 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-primary">
              Messages from the leaders guiding our mission.
            </h3>
            <div className="mt-8 space-y-8">
              {leadershipMessages.map((message) => (
                <article
                  key={message.title}
                  className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card"
                >
                  <div className="grid gap-0 lg:grid-cols-[280px_1fr]">
                    <div className="relative min-h-[320px]">
                      <img
                        src={message.image}
                        alt={message.imageAlt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/95 to-transparent p-6 text-white">
                        <p className="text-xs font-medium tracking-widest uppercase text-accent">
                          {message.role}
                        </p>
                        <h4 className="mt-2 font-display text-2xl font-semibold">{message.name}</h4>
                      </div>
                    </div>

                    <div className="p-7 md:p-8">
                      <div
                        className={`mb-5 h-1 w-16 rounded-full ${
                          message.accent === "accent" ? "bg-accent" : "bg-primary"
                        }`}
                      />
                      <h4 className="font-display text-2xl md:text-3xl font-semibold text-primary leading-tight">
                        {message.title}
                      </h4>
                      <div className="mt-5 space-y-4">
                        {message.paragraphs.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="text-sm md:text-base text-muted-foreground leading-8"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <span className="text-base font-semibold tracking-widest uppercase text-accent">Staff Gallery</span>
            <h3 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-primary">
              People who shape daily school life.
            </h3>
            <div className="mt-8">
              {staffGalleryCards.length > 0 && (
                <FloatingImageCardStack cards={staffGalleryCards} className="mx-0" />
              )}
            </div>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {categories.map((c) => (
              <article key={c.label} className="p-6 rounded-2xl bg-card border border-border/60 shadow-soft">
                <div className="w-11 h-11 rounded-full bg-accent-soft text-accent inline-flex items-center justify-center mb-4">
                  <Users size={18} />
                </div>
                <h3 className="font-display text-2xl font-semibold text-primary">{c.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

type Step = 0 | 1 | 2 | 3;
const STEP_LABELS = ["Personal", "Qualifications", "Experience", "Documents"];

export const JoinOurCommunitySection = ({ sticky = false }: { sticky?: boolean }) => {
  const ref = useReveal<HTMLDivElement>();
  const [activeForm, setActiveForm] = useState<"non-teaching" | "teaching">("non-teaching");
  const [step, setStep] = useState<Step>(0);
  const [loading, setLoading] = useState(false);

  const emptyNonTeaching = { name: "", phone: "", email: "", position: nonTeachingPositions[0], notes: "" };
  const emptyTeacher = {
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", county: "", postalCode: "",
    degree: "", major: "", certification: "", subjects: "",
    yearsExp: "", currentSchool: "", philosophy: "", references: "", additionalInfo: "",
  };
  const [nonTeachingForm, setNonTeachingForm] = useState(emptyNonTeaching);
  const [teacherForm, setTeacherForm] = useState(emptyTeacher);
  const [documentFile, setDocumentFile] = useState<File | null>(null);

  const resetAll = () => {
    setNonTeachingForm(emptyNonTeaching);
    setTeacherForm(emptyTeacher);
    setDocumentFile(null);
    setStep(0);
  };

  const switchForm = (next: "non-teaching" | "teaching") => {
    setActiveForm(next);
    resetAll();
  };

  const submitApplication = async ({
    applicantName,
    qualificationSummary,
    experienceSummary,
    file,
  }: {
    applicantName: string;
    qualificationSummary: string;
    experienceSummary: string;
    file: File | null;
  }) => {
    let cv_file_name: string | null = null;

    if (file) {
      const path = `applications/${Date.now()}-${file.name}`;
      const { error: upErr } = await supabase.storage
        .from(DOWNLOADS_BUCKET)
        .upload(path, file, { upsert: false });
      if (upErr) {
        toast.error("Document upload failed. Please try again.");
        return { ok: false };
      }
      cv_file_name = file.name;
    }

    const { error } = await supabase.from("staff_applications").insert({
      name: applicantName,
      qualification: qualificationSummary,
      experience: experienceSummary,
      cv_file_name,
    });

    if (error) {
      toast.error("Could not submit application. Please try again.");
      return { ok: false };
    }
    return { ok: true };
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((s) => (s + 1) as Step);
      return;
    }
    setLoading(true);
    let result = { ok: false };

    if (activeForm === "non-teaching") {
      result = await submitApplication({
        applicantName: nonTeachingForm.name.trim(),
        qualificationSummary: [
          "Application Type: Non-Teaching Staff",
          `Email: ${nonTeachingForm.email.trim()}`,
          `Phone: ${nonTeachingForm.phone.trim()}`,
          `Position Applied For: ${nonTeachingForm.position}`,
        ].join("\n"),
        experienceSummary: nonTeachingForm.notes.trim() ||
          "Document Bundle: Cover letter, CV, and supporting documents merged into one PDF.",
        file: documentFile,
      });
    } else {
      result = await submitApplication({
        applicantName: `${teacherForm.firstName.trim()} ${teacherForm.lastName.trim()}`.trim(),
        qualificationSummary: [
          "Application Type: Teaching Staff",
          `Email: ${teacherForm.email.trim()}`,
          `Phone: ${teacherForm.phone.trim()}`,
          `Address: ${teacherForm.address.trim() || "-"}`,
          `City: ${teacherForm.city.trim() || "-"}`,
          `County: ${teacherForm.county || "-"}`,
          `Postal Code: ${teacherForm.postalCode.trim() || "-"}`,
          `Highest Degree: ${teacherForm.degree || "-"}`,
          `Major / Area of Study: ${teacherForm.major.trim()}`,
          `Teaching Certification / Credential: ${teacherForm.certification.trim()}`,
          `Subject Areas: ${teacherForm.subjects.trim() || "-"}`,
        ].join("\n"),
        experienceSummary: [
          `Years of Teaching Experience: ${teacherForm.yearsExp || "-"}`,
          `Current / Most Recent School: ${teacherForm.currentSchool.trim() || "-"}`,
          `Teaching Philosophy: ${teacherForm.philosophy.trim() || "-"}`,
          `Professional References: ${teacherForm.references.trim() || "-"}`,
          `Additional Information: ${teacherForm.additionalInfo.trim() || "-"}`,
        ].join("\n"),
        file: documentFile,
      });
    }

    setLoading(false);
    if (!result.ok) return;
    toast.success("Application received! We will review your submission and respond.");
    resetAll();
  };

  return (
    <section className="py-20 md:py-28 bg-background">
      <div ref={ref} className="container reveal">
        <div className="max-w-3xl">
          <span className="font-display text-5xl md:text-6xl font-semibold text-accent italic">
            Vacancies
          </span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-primary leading-tight">
            Join Our Team — explore vacancies and apply.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Choose the non-teaching or teaching application form below. Complete each step and upload your merged PDF on the final step so our admin team can review your submission.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => switchForm("non-teaching")}
            className={`rounded-2xl border p-5 text-left transition-all ${
              activeForm === "non-teaching"
                ? "border-accent bg-accent-soft/40 shadow-card"
                : "border-border/60 bg-card hover:border-accent/50"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Vacancies</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-primary">Non-Teaching Staff</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Apply for support, technical, boarding, finance, and operations roles.
            </p>
          </button>

          <button
            type="button"
            onClick={() => switchForm("teaching")}
            className={`rounded-2xl border p-5 text-left transition-all ${
              activeForm === "teaching"
                ? "border-accent bg-accent-soft/40 shadow-card"
                : "border-border/60 bg-card hover:border-accent/50"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Vacancies</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-primary">Teaching Staff</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Complete the Teacher Application form below to apply for a teaching vacancy. Only shortlisted candidates will be invited for interviews.</p>
          </button>
        </div>

        <form
          onSubmit={onSubmit}
          className={`mt-10 bg-card rounded-2xl shadow-card p-6 md:p-8 border border-border/60 ${
            sticky ? "lg:sticky lg:top-28" : ""
          }`}
        >
          <Stepper step={step} onJump={(s) => setStep(s)} />

          <div className="mt-8">
            {activeForm === "non-teaching"
              ? renderNonTeachingStep(step, nonTeachingForm, setNonTeachingForm, documentFile, setDocumentFile)
              : renderTeacherStep(step, teacherForm, setTeacherForm, documentFile, setDocumentFile)}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1) as Step)}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground/80 disabled:opacity-40"
            >
              ‹ Back
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={resetAll}
                className="text-sm font-medium text-muted-foreground hover:text-primary"
              >
                Reset
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-elegant disabled:opacity-60"
              >
                {step < 3 ? "Next ›" : loading ? "Submitting..." : (<>Submit <Send size={14} /></>)}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

const Stepper = ({ step, onJump }: { step: Step; onJump: (s: Step) => void }) => (
  <ol className="flex flex-wrap items-center gap-y-3">
    {STEP_LABELS.map((label, i) => {
      const isDone = i < step;
      const isCurrent = i === step;
      return (
        <li key={label} className="flex items-center">
          <button
            type="button"
            onClick={() => i <= step && onJump(i as Step)}
            className="flex items-center gap-2 text-sm"
          >
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                isCurrent
                  ? "bg-primary text-primary-foreground"
                  : isDone
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {i + 1}
            </span>
            <span className={`font-medium ${isCurrent ? "text-primary" : "text-muted-foreground"}`}>
              {label}
            </span>
          </button>
          {i < STEP_LABELS.length - 1 && <span className="mx-3 h-px w-8 bg-border md:w-12" />}
        </li>
      );
    })}
  </ol>
);

type NonTeaching = { name: string; phone: string; email: string; position: string; notes: string };

const renderNonTeachingStep = (
  step: Step,
  form: NonTeaching,
  setForm: (v: NonTeaching) => void,
  documentFile: File | null,
  setDocumentFile: (f: File | null) => void,
) => {
  if (step === 0) {
    return (
      <FormSection title="Personal Details">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="e.g. Mary Wanjiru" />
          <Field label="Phone Number" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="0712 345 678" />
          <Field label="Email Address" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="mary@example.com" />
        </div>
      </FormSection>
    );
  }
  if (step === 1) {
    return (
      <FormSection title="Qualifications">
        <SelectField
          label="Position Applied For"
          value={form.position}
          onChange={(v) => setForm({ ...form, position: v })}
          options={nonTeachingPositions}
        />
      </FormSection>
    );
  }
  if (step === 2) {
    return (
      <FormSection title="Experience">
        <TextAreaField
          label="Relevant Experience / Notes"
          value={form.notes}
          onChange={(v) => setForm({ ...form, notes: v })}
          placeholder="Briefly summarise your experience, availability, or any notes for our team."
          required={false}
        />
      </FormSection>
    );
  }
  return <DocumentsStep documentFile={documentFile} setDocumentFile={setDocumentFile} />;
};

type Teacher = typeof emptyTeacherType;
const emptyTeacherType = {
  firstName: "", lastName: "", email: "", phone: "",
  address: "", city: "", county: "", postalCode: "",
  degree: "", major: "", certification: "", subjects: "",
  yearsExp: "", currentSchool: "", philosophy: "", references: "", additionalInfo: "",
};

const renderTeacherStep = (
  step: Step,
  form: Teacher,
  setForm: (v: Teacher) => void,
  documentFile: File | null,
  setDocumentFile: (f: File | null) => void,
) => {
  if (step === 0) {
    return (
      <FormSection title="Personal Details">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="First Name" value={form.firstName} onChange={(v) => setForm({ ...form, firstName: v })} placeholder="Jane" />
          <Field label="Last Name" value={form.lastName} onChange={(v) => setForm({ ...form, lastName: v })} placeholder="Doe" />
          <Field label="Email Address" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="jane.doe@email.com" />
          <Field label="Phone Number" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="0712 345 678" />
        </div>
        <div className="mt-5 grid gap-5">
          <Field label="Street Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} placeholder="P.O. Box or physical address" required={false} />
          <div className="grid gap-5 md:grid-cols-3">
            <Field label="City / Town" value={form.city} onChange={(v) => setForm({ ...form, city: v })} placeholder="Eldoret" required={false} />
            <SelectField label="County" value={form.county} onChange={(v) => setForm({ ...form, county: v })} options={kenyaCounties} placeholder="Select county" required={false} />
            <Field label="Postal Code" value={form.postalCode} onChange={(v) => setForm({ ...form, postalCode: v })} placeholder="30100" required={false} />
          </div>
        </div>
      </FormSection>
    );
  }
  if (step === 1) {
    return (
      <FormSection title="Qualifications">
        <div className="grid gap-5 md:grid-cols-2">
          <SelectField label="Highest Degree" value={form.degree} onChange={(v) => setForm({ ...form, degree: v })} options={degreeOptions} placeholder="Select degree" />
          <Field label="Major / Area of Study" value={form.major} onChange={(v) => setForm({ ...form, major: v })} placeholder="Mathematics" />
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field label="Teaching Certification / Credential" value={form.certification} onChange={(v) => setForm({ ...form, certification: v })} placeholder="e.g. TSC Registration Number" />
          <Field label="Subject Areas You Can Teach" value={form.subjects} onChange={(v) => setForm({ ...form, subjects: v })} placeholder="Biology, Chemistry" required={false} />
        </div>
      </FormSection>
    );
  }
  if (step === 2) {
    return (
      <FormSection title="Experience">
        <div className="grid gap-5 md:grid-cols-2">
          <SelectField label="Years of Teaching Experience" value={form.yearsExp} onChange={(v) => setForm({ ...form, yearsExp: v })} options={teachingExperienceOptions} placeholder="Select years" />
          <Field label="Current / Most Recent School" value={form.currentSchool} onChange={(v) => setForm({ ...form, currentSchool: v })} placeholder="Most recent school" required={false} />
        </div>
        <div className="mt-5 grid gap-5">
          <TextAreaField label="Teaching Philosophy" value={form.philosophy} onChange={(v) => setForm({ ...form, philosophy: v })} placeholder="Share your approach to teaching and learning." required={false} />
          <TextAreaField label="Professional References" value={form.references} onChange={(v) => setForm({ ...form, references: v })} placeholder="List names and contact details." required={false} />
          <TextAreaField label="Additional Information" value={form.additionalInfo} onChange={(v) => setForm({ ...form, additionalInfo: v })} placeholder="Availability, extracurricular interests, or anything else." required={false} />
        </div>
      </FormSection>
    );
  }
  return <DocumentsStep documentFile={documentFile} setDocumentFile={setDocumentFile} />;
};

const DocumentsStep = ({
  documentFile,
  setDocumentFile,
}: {
  documentFile: File | null;
  setDocumentFile: (f: File | null) => void;
}) => (
  <FormSection title="Documents">
    <label className="text-sm font-medium text-foreground/80">
      Upload Cover Letter, CV, and Documents as One PDF (Merged)
    </label>
    <label className="mt-2 flex items-center gap-3 rounded-lg border-2 border-dashed border-border bg-secondary/30 px-4 py-3 transition-colors cursor-pointer hover:border-accent/60">
      <Upload size={18} className="text-accent" />
      <span className="truncate text-sm text-muted-foreground">
        {documentFile?.name || "Click to upload merged PDF"}
      </span>
      <input
        type="file"
        accept=".pdf"
        required
        className="hidden"
        onChange={(e) => setDocumentFile(e.target.files?.[0] ?? null)}
      />
    </label>
    <p className="mt-2 text-xs text-muted-foreground">
      Please combine your cover letter, CV, and supporting documents into a single PDF before uploading.
    </p>
  </FormSection>
);


const FormSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="rounded-2xl border border-border/60 bg-background p-6">
    <h4 className="font-display text-2xl font-semibold text-primary">{title}</h4>
    <div className="mt-5">{children}</div>
  </section>
);

const Field = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = true,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) => (
  <div>
    <label className="text-sm font-medium text-foreground/80">{label}</label>
    <input
      required={required}
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="mt-2 w-full h-12 px-4 rounded-lg bg-background border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
    />
  </div>
);

const SelectField = ({
  label,
  value,
  onChange,
  options,
  placeholder,
  required = true,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
  required?: boolean;
}) => (
  <div>
    <label className="text-sm font-medium text-foreground/80">{label}</label>
    <select
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="mt-2 w-full h-12 px-4 rounded-lg bg-background border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
    >
      <option value="">{placeholder ?? "Select an option"}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </div>
);

const TextAreaField = ({
  label,
  value,
  onChange,
  placeholder,
  required = true,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
}) => (
  <div>
    <label className="text-sm font-medium text-foreground/80">{label}</label>
    <textarea
      required={required}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      rows={4}
      className="mt-2 w-full rounded-lg bg-background border border-border px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
    />
  </div>
);
