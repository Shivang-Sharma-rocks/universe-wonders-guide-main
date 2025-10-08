import nebulaImg from "@/assets/nebula-1.jpg";
import saturnImg from "@/assets/saturn.jpg";
import galaxyImg from "@/assets/galaxy.jpg";
import blackholeImg from "@/assets/blackhole.jpg";

const portals = [
  { name: "Nebulae Archive", image: nebulaImg, description: "Stellar nurseries" },
  { name: "Planetary Systems", image: saturnImg, description: "Worlds beyond" },
  { name: "Deep Space", image: galaxyImg, description: "Distant galaxies" },
  { name: "Exotic Objects", image: blackholeImg, description: "Black holes" },
];

const PortalGallery = () => {
  return (
    <section className="py-16 bg-gradient-nebula">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-starlight mb-12">
          Cosmic Portals
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portals.map((portal, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer transition-transform hover:scale-105"
            >
              <img
                src={portal.image}
                alt={portal.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-space-dark via-space-dark/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-starlight">
                <h3 className="text-xl font-bold mb-1">{portal.name}</h3>
                <p className="text-sm text-starlight/80">{portal.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortalGallery;
