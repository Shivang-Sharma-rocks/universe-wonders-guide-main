import Header from "@/components/Header";
import Footer from "@/components/Footer";
import galaxyImg from "@/assets/galaxy.jpg";
import nebulaImg from "@/assets/nebula-1.jpg";
import blackholeImg from "@/assets/blackhole.jpg";
import saturnImg from "@/assets/saturn.jpg";

const DiscoveryCard = ({ title, summary, img }: { title: string; summary: string; img?: string }) => (
  <article className="overflow-hidden rounded-lg border shadow-sm bg-background">
    {img && <img src={img} alt={title} className="h-48 w-full object-cover" />}
    <div className="p-4">
      <h4 className="mb-2 text-xl font-semibold">{title}</h4>
      <p className="mb-2 text-sm text-muted-foreground">{summary}</p>
      <p className="text-xs text-muted-foreground/70">Published: 2025-10-01 • Source: Observatory X</p>
    </div>
  </article>
);

const Discoveries = () => {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="bg-gradient-to-b from-neutral-900 to-neutral-800 py-12">
        <div className="container mx-auto px-4 text-white">
          <h2 className="mb-4 text-4xl font-bold">Recent Discoveries</h2>
          <p className="mb-6 max-w-2xl text-lg text-neutral-300">
            Explore recent findings, high-resolution imagery, and short summaries curated from scientific
            publications and observatory releases.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <img src={galaxyImg} alt="highlight-1" className="h-40 w-full rounded object-cover" />
            <img src={nebulaImg} alt="highlight-2" className="h-40 w-full rounded object-cover" />
            <img src={blackholeImg} alt="highlight-3" className="h-40 w-full rounded object-cover" />
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <DiscoveryCard
            title="New Exoplanet in the Habitable Zone"
            summary="Astronomers detected an Earth-sized planet orbiting a nearby sun-like star within the habitable zone."
            img={galaxyImg}
          />
          <DiscoveryCard
            title="Strange Emission from a Distant Quasar"
            summary="A quasar showed unusual spectral lines suggesting previously unknown physical processes near its accretion disk."
            img={nebulaImg}
          />
          <DiscoveryCard
            title="New Insights on Black Hole Mergers"
            summary="Updated gravitational wave models improve our understanding of black hole pair formation."
            img={blackholeImg}
          />
        </section>

        <section className="mt-12">
          <h3 className="mb-4 text-2xl font-semibold">Image gallery</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <img src={galaxyImg} alt="galaxy" className="h-36 w-full rounded object-cover" />
            <img src={nebulaImg} alt="nebula" className="h-36 w-full rounded object-cover" />
            <img src={blackholeImg} alt="blackhole" className="h-36 w-full rounded object-cover" />
            <img src={saturnImg} alt="saturn" className="h-36 w-full rounded object-cover" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Discoveries;
