import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { Facilities } from "@/components/Facilities";
import { Activities } from "@/components/Activities";
import { Gallery } from "@/components/Gallery";
import { SchoolVideo } from "@/components/SchoolVideo";
import { Footer } from "@/components/Footer";

const LifeAtCarmelPage = () => {
  useEffect(() => {
    document.title = "Life at ACGSS | Apostolic Carmel Girls' Senior School, Eldoret";
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Life at ACGSS"
        title="Highschool life shaped by faith, friendship, and growth."
        text="Explore facilities, clubs, co-curricular life, boarding spaces, creative activities, and everyday moments around campus."
      />
      <Facilities />
      <Activities />
      <Gallery />
      <SchoolVideo />
      <Footer />
    </main>
  );
};

export default LifeAtCarmelPage;
