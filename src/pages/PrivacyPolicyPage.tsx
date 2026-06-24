import { useEffect } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";

const sections = [
  {
    title: "Information We Collect",
    points: [
      "We collect information you choose to submit through contact forms, staff application forms, and document requests.",
      "This may include your name, email address, message content, qualifications, experience details, and CV file name.",
      "Basic technical information such as browser activity and cookie preferences may also be stored to support site functionality.",
    ],
  },
  {
    title: "How We Use Your Information",
    points: [
      "To respond to inquiries from parents, students, alumni, and visitors.",
      "To review staff applications and manage recruitment communication.",
      "To publish and manage school updates, downloads, and administrative content.",
      "To improve the performance, security, and usability of the website.",
    ],
  },
  {
    title: "Information Submitted by Parents, Students, and Applicants",
    points: [
      "When you contact the school or submit a staff application, the information provided is used only for school communication, review, and follow-up.",
      "Application details and uploaded file names may be stored securely for administrative review by authorized school staff.",
      "We encourage users not to submit unnecessary sensitive personal information through general website forms.",
    ],
  },
  {
    title: "Cookies",
    points: [
      "This website may use cookies or similar technologies to remember preferences and improve your browsing experience.",
      "Cookie choices are stored on your device so that your preference can be respected on future visits.",
    ],
  },
  {
    title: "Sharing and Protection",
    points: [
      "We do not sell personal information.",
      "Information is only shared when necessary for school operations, legal compliance, or secure technical hosting.",
      "We take reasonable administrative and technical steps to protect personal information from unauthorized access or misuse.",
    ],
  },
  {
    title: "Data Retention",
    points: [
      "We keep submitted messages, applications, and administrative records only for as long as reasonably necessary for school operations, communication, and legal or safeguarding responsibilities.",
      "Files and form records that are no longer needed may be deleted or archived according to internal administrative practice.",
    ],
  },
  {
    title: "Your Rights",
    points: [
      "You may request access to the personal information you have shared with the school through this website.",
      "You may ask for inaccurate information to be corrected or for submitted information to be removed where appropriate.",
      "To make a privacy request, please contact the school directly using the contact details below.",
    ],
  },
];

const PrivacyPolicyPage = () => {
  useEffect(() => {
    document.title = "Privacy Policy | Apostolic Carmel Girls' Senior School, Eldoret";
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Privacy Policy"
        title="How ACGSS, Eldoret handles personal information."
        text="This policy explains what information may be collected through the website, how it is used, and the choices available to visitors, families, and applicants."
      />

      <section className="py-16 md:py-20">
        <div className="container max-w-4xl">
          <div className="rounded-3xl border border-border/60 bg-card p-7 shadow-card md:p-10">
            <div className="mb-8 flex flex-col gap-3 border-b border-border/70 pb-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
              <p>Effective date: May 20, 2026</p>
              <p>Applies to the Apostolic Carmel Girls&apos; Senior School, Eldoret website and its contact forms.</p>
            </div>

            <p className="text-sm leading-7 text-muted-foreground">
              Apostolic Carmel Girls&apos; Senior School, Eldoret respects the privacy of students, parents,
              staff, alumni, and all website visitors. By using this website or submitting information
              through it, you acknowledge the practices described in this policy.
            </p>

            <div className="mt-8 space-y-8">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="font-display text-3xl font-semibold text-primary">{section.title}</h2>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground md:text-base">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <section className="mt-8 border-t border-border/70 pt-8">
              <h2 className="font-display text-3xl font-semibold text-primary">Contact</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
                For questions about this Privacy Policy or any information submitted through the
                website, please contact Apostolic Carmel Girls&apos; Senior School, Eldoret, Racecourse,
                Eldoret, via <a className="text-primary underline underline-offset-4" href="mailto:apcarmelrc@gmail.com">apcarmelrc@gmail.com</a> or
                call <span className="text-primary">0112 247 770</span>.
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default PrivacyPolicyPage;
