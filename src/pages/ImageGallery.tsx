import Header from "@/components/Header";
import Footer from "@/components/Footer";
import galaxy from "@/assets/galaxy.jpg";

const ImageGallery = () => (
  <div className="min-h-screen">
    <Header />
    <main className="container mx-auto px-4 py-12">
      <h2 className="mb-4 text-3xl font-bold">Image Gallery</h2>
      <p className="mb-6 text-muted-foreground">A curated gallery of cosmic images.</p>
      <img src={galaxy} alt="galaxy" className="rounded shadow" />
    </main>
    <Footer />
  </div>
);

export default ImageGallery;
