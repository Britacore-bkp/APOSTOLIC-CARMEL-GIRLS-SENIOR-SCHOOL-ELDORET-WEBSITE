import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CookieConsent } from "@/components/CookieConsent";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AdminDashboardPage from "./pages/AdminDashboardPage.tsx";
import AdminEventsNewsPage from "./pages/AdminEventsNewsPage.tsx";
import Index from "./pages/Index.tsx";
import AdmissionsPage from "./pages/AdmissionsPage.tsx";
import AlumniPage from "./pages/AlumniPage.tsx";
import AlumniAssociationPage from "./pages/AlumniAssociationPage.tsx";
import EventsNewsPage from "./pages/EventsNewsPage.tsx";
import JoinOurTeamPage from "./pages/JoinOurTeamPage.tsx";
import LifeAtCarmelPage from "./pages/LifeAtCarmelPage.tsx";
import NotFound from "./pages/NotFound.tsx";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage.tsx";
import StaffPage from "./pages/StaffPage.tsx";
import VirtualTourPage from "./pages/VirtualTourPage.tsx";

const queryClient = new QueryClient();

const ScrollManager = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth" }), 0);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location.pathname, location.hash]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollManager />
        <CookieConsent />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/curricula" element={<Navigate to="/admissions#pathways" replace />} />
          <Route path="/co-curricular" element={<Navigate to="/life-at-carmel#activities" replace />} />
          <Route path="/join-our-team" element={<JoinOurTeamPage />} />
          <Route path="/join-our-community" element={<JoinOurTeamPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/alumni" element={<AlumniPage />} />
          <Route path="/alumni-association" element={<AlumniAssociationPage />} />
          <Route path="/life-at-carmel" element={<LifeAtCarmelPage />} />
          <Route path="/virtual-tour" element={<VirtualTourPage />} />
          <Route path="/staff" element={<StaffPage />} />
          <Route path="/events-news" element={<EventsNewsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/data-privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/events-news" element={<AdminEventsNewsPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
