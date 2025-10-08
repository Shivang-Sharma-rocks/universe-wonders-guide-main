import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ResearchPapers = () => (
  <div className="min-h-screen">
    <Header />
    <main className="container mx-auto px-4 py-12">
      <h2 className="mb-4 text-3xl font-bold">Research Papers</h2>
      <p className="text-muted-foreground">Selected peer-reviewed publications and preprints referenced by our articles.</p>
    </main>
    <Footer />
  </div>
);

export default ResearchPapers;
