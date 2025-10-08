import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoryNav from "@/components/CategoryNav";
import NewsSection from "@/components/NewsSection";
import PortalGallery from "@/components/PortalGallery";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <CategoryNav />
      <NewsSection />
      <PortalGallery />
      <Footer />
    </div>
  );
};

export default Index;
