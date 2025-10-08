import Header from "@/components/Header";
import Footer from "@/components/Footer";

const EducationalMaterials = () => (
  <div className="min-h-screen">
    <Header />
    <main className="container mx-auto px-4 py-12">
      <h2 className="mb-4 text-3xl font-bold">Educational Materials</h2>
      <p className="text-muted-foreground">Lesson plans, activities, and resources for educators and students.</p>
    </main>
    <Footer />
  </div>
);

export default EducationalMaterials;
