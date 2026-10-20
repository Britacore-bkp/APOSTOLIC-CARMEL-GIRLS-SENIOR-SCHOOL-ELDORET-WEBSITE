import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AdmissionsPreview } from "@/components/AdmissionsPreview";
import { About } from "@/components/About";
import { History } from "@/components/History";
import { ActivitiesPreview } from "@/components/Activities";
import { FacilitiesPreview } from "@/components/Facilities";
import { Staff } from "@/components/Staff";
import { Events } from "@/components/Events";
import { Footer } from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    document.title = "Apostolic Carmel Girls' Senior School, Eldoret — Seeking the Heights";
    const meta = document.querySelector('meta[name="description"]');
    const content =
      "Apostolic Carmel Girls' Senior School, Racecourse, Eldoret — a Catholic school empowering young women through faith, academic excellence, and character formation.";
    if (meta) meta.setAttribute("content", content);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = content;
      document.head.appendChild(m);
    }
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <AdmissionsPreview />
      <About />
      <Staff />
      <History />
      <FacilitiesPreview />
      <ActivitiesPreview />
      <Events />
      <Footer />
    </main>
  );
};

export default Index;
