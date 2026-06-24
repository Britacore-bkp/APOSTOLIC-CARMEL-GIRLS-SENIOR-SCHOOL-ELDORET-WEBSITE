import { useEffect } from "react";
import { Footer } from "@/components/Footer";
import { JoinOurCommunitySection } from "@/components/Staff";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";

const JoinOurTeamPage = () => {
  useEffect(() => {
    document.title = "Join Our Team | Apostolic Carmel Girls' Senior School, Eldoret";
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Vacancies"
        title="Apply for teaching and non-teaching vacancies at ACGSS, Eldoret."
        text="Choose the application form that matches your role and send your details directly to the admin vacancies panel for review."
      />
      <JoinOurCommunitySection />
      <Footer />
    </main>
  );
};

export default JoinOurTeamPage;
