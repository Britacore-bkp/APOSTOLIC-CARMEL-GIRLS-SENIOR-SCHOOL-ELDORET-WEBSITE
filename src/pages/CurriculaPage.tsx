import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { Curricula } from "@/components/Curricula";
import { Footer } from "@/components/Footer";

const CurriculaPage = () => {
  useEffect(() => {
    document.title = "Curricula | Apostolic Carmel Girls' Senior School, Eldoret";
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Curricula"
        title="Learning pathways for Senior School."
        text="Explore the academic pathways, subjects, mentoring, and future-ready learning environment at ACGSS, Eldoret."
      />
      <Curricula />
      <Footer />
    </main>
  );
};

export default CurriculaPage;
