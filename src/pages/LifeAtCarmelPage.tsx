import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { PublishedDocuments } from "@/components/PublishedDocuments";
import { DOCUMENT_CATEGORIES } from "@/lib/publishedDocuments";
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
        text="Explore clubs, co-curricular life, creative activities, and everyday moments around campus."
      />
      <Activities />
      <div id="co-curricular-calendar" className="container scroll-mt-28 pb-16">
        <PublishedDocuments category={DOCUMENT_CATEGORIES.calendar} title="Co-curricular event calendar" emptyText="Please contact the school office for the latest co-curricular dates. The calendar will be available here when published." />
      </div>
      <Gallery />
      <SchoolVideo />
      <Footer />
    </main>
  );
};

export default LifeAtCarmelPage;
