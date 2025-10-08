import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLocation } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const ITEMS = [
  { title: "Home", path: "/" },
  { title: "About Cosmic Wonders", path: "/about" },
  { title: "Discoveries", path: "/discoveries" },
  { title: "Image Gallery", path: "/image-gallery" },
  { title: "Resources", path: "/resources" },
  { title: "Educational Materials", path: "/educational-materials" },
  { title: "Research Papers", path: "/research-papers" },
  { title: "Contact", path: "/contact" },
  { title: "APOD (NASA) example", path: "/resources" },
  { title: "New Exoplanet in the Habitable Zone", path: "/discoveries" },
  { title: "Black Hole Mergers", path: "/discoveries" },
];

const SearchResults = () => {
  const q = useQuery().get("q") || "";
  const query = q.trim().toLowerCase();

  const results = query
    ? ITEMS.filter((it) => it.title.toLowerCase().includes(query))
    : [];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h2 className="mb-4 text-3xl font-bold">Search results</h2>
        <p className="mb-6 text-muted-foreground">Query: "{q}"</p>

        {query === "" ? (
          <p className="text-sm text-muted-foreground">Enter a search term in the header to find pages and content.</p>
        ) : results.length === 0 ? (
          <p className="text-sm text-muted-foreground">No results found.</p>
        ) : (
          <ul className="space-y-4">
            {results.map((r) => (
              <li key={r.path} className="rounded border p-4">
                <a href={r.path} className="text-lg font-semibold text-primary-foreground hover:underline">{r.title}</a>
                <div className="text-sm text-muted-foreground">{r.path}</div>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default SearchResults;
