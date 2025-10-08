import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroRocket from "@/assets/hero-rocket.jpg";
import galaxyImg from "@/assets/galaxy.jpg";
import saturnImg from "@/assets/saturn.jpg";
import nebulaImg from "@/assets/nebula-1.jpg";
import blackholeImg from "@/assets/blackhole.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero banner with image */}
      <div className="relative -mt-1">
        <img
          src={heroRocket}
          alt="rocket hero"
          className="w-full max-h-72 object-cover brightness-90"
        />
        <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center">
          <div className="rounded bg-black/40 px-6 py-4 text-center text-white">
            <h1 className="text-3xl font-bold">About Cosmic Wonders</h1>
            <p className="mt-2 text-sm">A visual guide to the most awe-inspiring discoveries in the universe.</p>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-8">
          <h3 className="mb-2 text-2xl font-semibold">Who we are</h3>
          <p className="mb-6 text-lg text-muted-foreground">
            Cosmic Wonders is a curated guide to the most inspiring discoveries and phenomena across the universe.
            We collect high-quality articles, images, and interactive content to help enthusiasts and students learn
            about astronomy, astrophysics, and space exploration.
          </p>
        </section>

        <section className="mb-12 grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-start gap-3">
            <h4 className="text-xl font-semibold">Mission</h4>
            <p className="text-muted-foreground">
              Make complex astronomical topics accessible and engaging through visual storytelling.
            </p>
            <img src={galaxyImg} alt="galaxy" className="mt-4 w-full rounded-md object-cover" />
          </div>

          <div className="flex flex-col items-start gap-3">
            <h4 className="text-xl font-semibold">Team</h4>
            <p className="text-muted-foreground">
              Astronomers, designers, and educators collaborate to produce accurate and engaging content.
            </p>
            <div className="mt-4 flex gap-3">
              <img src={saturnImg} alt="team-1" className="h-20 w-20 rounded object-cover" />
              <img src={nebulaImg} alt="team-2" className="h-20 w-20 rounded object-cover" />
            </div>
          </div>

          <div className="flex flex-col items-start gap-3">
            <h4 className="text-xl font-semibold">Gallery</h4>
            <p className="text-muted-foreground">Selected imagery and highlights from recent articles.</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <img src={blackholeImg} alt="blackhole" className="h-24 w-full rounded object-cover" />
              <img src={galaxyImg} alt="galaxy-2" className="h-24 w-full rounded object-cover" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
