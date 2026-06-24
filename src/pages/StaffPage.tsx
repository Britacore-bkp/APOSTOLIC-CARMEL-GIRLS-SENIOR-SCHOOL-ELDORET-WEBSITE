import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { StaffDirectory } from "@/components/Staff";
import { Footer } from "@/components/Footer";

const StaffPage = () => {
  useEffect(() => {
    document.title = "Our Staff | Apostolic Carmel Girls' Senior School, Eldoret";
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Our Staff"
        title="Meet the people behind the mission."
        text="Learn about the teams supporting academics, pastoral care, boarding life, administration, and school operations."
      />
      <StaffDirectory />
      <Footer />
    </main>
  );
};

export default StaffPage;
