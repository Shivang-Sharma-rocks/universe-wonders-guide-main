import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Newsletter = () => (
  <div className="min-h-screen">
    <Header />
    <main className="container mx-auto px-4 py-12">
      <h2 className="mb-4 text-3xl font-bold">Newsletter</h2>
      <p className="text-muted-foreground">Subscribe to our monthly newsletter for updates and featured discoveries.</p>
    </main>
    <Footer />
  </div>
);

export default Newsletter;
