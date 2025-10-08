import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SocialMedia = () => (
  <div className="min-h-screen">
    <Header />
    <main className="container mx-auto px-4 py-12">
      <h2 className="mb-4 text-3xl font-bold">Social Media</h2>
      <p className="text-muted-foreground">Follow us on Twitter, Instagram, and Mastodon for short updates.</p>
    </main>
    <Footer />
  </div>
);

export default SocialMedia;
