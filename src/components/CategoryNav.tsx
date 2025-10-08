import { Sparkles, Star, Orbit, Cloud, CircleDot, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  { name: "Planets", icon: CircleDot, color: "bg-blue-500" },
  { name: "Stars", icon: Star, color: "bg-yellow-500" },
  { name: "Galaxies", icon: Orbit, color: "bg-purple-500" },
  { name: "Nebulae", icon: Cloud, color: "bg-pink-500" },
  { name: "Black Holes", icon: Sparkles, color: "bg-orange-500" },
  { name: "Events", icon: Calendar, color: "bg-green-500" },
];

const CategoryNav = () => {
  return (
    <section className="bg-gradient-cosmic py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant="secondary"
              className="h-auto py-6 flex flex-col gap-3 hover:scale-105 transition-transform"
            >
              <category.icon className="h-8 w-8" />
              <span className="font-semibold">{category.name}</span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryNav;
