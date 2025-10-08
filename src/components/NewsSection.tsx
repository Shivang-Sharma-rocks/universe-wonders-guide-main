import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const news = [
  {
    title: "New Exoplanet Discovery in Habitable Zone",
    date: "July 28, 2025",
    summary: "Astronomers discover potentially habitable world 100 light-years away",
  },
  {
    title: "James Webb Captures Stunning Images of Jupiter's Moons",
    date: "July 25, 2025",
    summary: "Unprecedented detail reveals volcanic activity on Io",
  },
  {
    title: "Breakthrough in Black Hole Jet Formation Research",
    date: "July 22, 2025",
    summary: "Scientists solve decades-old mystery of relativistic jets",
  },
  {
    title: "Perseid Meteor Shower Peak Viewing Guide",
    date: "July 20, 2025",
    summary: "Best viewing times and locations for this year's spectacular display",
  },
];

const NewsSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-bold text-foreground">Latest Discoveries</h2>
          <Button variant="outline">View All News</Button>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-sm text-accent font-semibold mb-2">{item.date}</div>
                <h3 className="text-lg font-bold mb-3 text-card-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.summary}</p>
                <Button variant="link" className="mt-4 p-0 h-auto text-primary">
                  Read More →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
