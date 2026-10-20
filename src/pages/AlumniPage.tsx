import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { Alumni } from "@/components/Alumni";
import { AlumniConnections } from "@/components/AlumniConnections";
import { Footer } from "@/components/Footer";

const AlumniPage = () => {
  useEffect(() => {
    document.title = "Alumni | Apostolic Carmel Girls' Senior School, Eldoret";
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Alumni"
        title="Carmelite women, connected for life."
        text="Celebrate alumni stories and connect with the wider Apostolic ACGSS, Eldoret community."
      />
      <Alumni />
      <AlumniConnections />
      <Footer />
    </main>
  );
};

export default AlumniPage;
