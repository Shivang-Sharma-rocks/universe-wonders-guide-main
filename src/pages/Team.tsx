import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Team = () => (
  <div className="min-h-screen">
    <Header />
    <main className="container mx-auto px-4 py-12">
      <h2 className="mb-4 text-3xl font-bold">Team</h2>
      <p className="text-muted-foreground">Meet the astronomers, designers, and educators behind Cosmic Wonders.</p>
    </main>
    <Footer />
  </div>
);

export default Team;
