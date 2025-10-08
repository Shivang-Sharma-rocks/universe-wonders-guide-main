import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Discoveries from "./pages/Discoveries";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import OurMission from "./pages/OurMission";
import Team from "./pages/Team";
import Partners from "./pages/Partners";
import ImageGallery from "./pages/ImageGallery";
import EducationalMaterials from "./pages/EducationalMaterials";
import ResearchPapers from "./pages/ResearchPapers";
import Newsletter from "./pages/Newsletter";
import SocialMedia from "./pages/SocialMedia";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import Accessibility from "./pages/Accessibility";
import Press from "./pages/Press";
import Careers from "./pages/Careers";
import NotFound from "./pages/NotFound";
import SearchResults from "./pages/SearchResults";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/discoveries" element={<Discoveries />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/our-mission" element={<OurMission />} />
          <Route path="/team" element={<Team />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/image-gallery" element={<ImageGallery />} />
          <Route path="/educational-materials" element={<EducationalMaterials />} />
          <Route path="/research-papers" element={<ResearchPapers />} />
          <Route path="/press" element={<Press />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/social-media" element={<SocialMedia />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/accessibility" element={<Accessibility />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
