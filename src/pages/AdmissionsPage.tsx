import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { Admissions } from "@/components/Admissions";
import { AdmissionPathways } from "@/components/AdmissionPathways";
import { Footer } from "@/components/Footer";

const AdmissionsPage = () => {
  useEffect(() => {
    document.title = "Admissions | Apostolic Carmel Girls' Senior School, Eldoret";
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Admissions"
        title="Begin your daughter's Carmelite journey."
        text="Find admission contacts, pathway preferences, and the application form for the upcoming intake."
      />
      <Admissions />
      <AdmissionPathways />
      <Footer />
    </main>
  );
};

export default AdmissionsPage;
