import Header from "@/components/Header";
import Footer from "@/components/Footer";

const OurMission = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h2 className="mb-4 text-3xl font-bold">Our Mission</h2>
        <p className="text-muted-foreground">Our mission is to bring the wonders of space to everyone through accessible articles, imagery, and interactive tools.</p>
      </main>
      <Footer />
    </div>
  );
};

export default OurMission;
