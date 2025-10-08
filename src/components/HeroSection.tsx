import heroRocket from "@/assets/hero-rocket.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-[600px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroRocket})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-space-dark/80 via-space-dark/60 to-space-dark/90" />
      </div>
      
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
        <h2 className="text-6xl md:text-7xl font-bold text-starlight mb-6 animate-fade-in">
          COSMIC WONDERS
        </h2>
        <div className="bg-secondary/90 backdrop-blur-sm px-8 py-6 rounded-lg mb-8 max-w-3xl animate-slide-up">
          <h3 className="text-3xl md:text-4xl font-bold text-accent mb-3">
            PILLARS OF CREATION / EAGLE NEBULA
          </h3>
          <p className="text-xl text-secondary-foreground mb-2">
            Wonder of the Week
          </p>
          <p className="text-lg text-secondary-foreground/80">
            Witness the birthplace of stars in the Eagle Nebula's iconic pillars
          </p>
        </div>
        <p className="text-2xl text-accent font-semibold animate-pulse-glow">
          Captured by James Webb Space Telescope • 6,500 light-years away
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
