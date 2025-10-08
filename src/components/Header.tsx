import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Header = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function onSearchSubmit(e?: React.KeyboardEvent<HTMLInputElement>) {
    if (e && e.key !== "Enter") return;
    const q = query.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="bg-primary border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-cosmic flex items-center justify-center">
                <span className="text-2xl">🌌</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary-foreground">Cosmic Wonders</h1>
                <p className="text-xs text-primary-foreground/80">Explore the Universe</p>
              </div>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Button asChild variant="ghost" className="text-primary-foreground hover:text-accent hover:bg-primary/50">
              <Link to="/">Home</Link>
            </Button>
            <Button asChild variant="ghost" className="text-primary-foreground hover:text-accent hover:bg-primary/50">
              <Link to="/about">About</Link>
            </Button>
            <Button asChild variant="ghost" className="text-primary-foreground hover:text-accent hover:bg-primary/50">
              <Link to="/discoveries">Discoveries</Link>
            </Button>
            <Button asChild variant="ghost" className="text-primary-foreground hover:text-accent hover:bg-primary/50">
              <Link to="/resources">Resources</Link>
            </Button>
            <Button asChild variant="ghost" className="text-primary-foreground hover:text-accent hover:bg-primary/50">
              <Link to="/contact">Contact</Link>
            </Button>
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search wonders..."
                value={query}
                onChange={(e) => setQuery((e.target as HTMLInputElement).value)}
                onKeyDown={onSearchSubmit}
                className="pl-9 w-64 bg-secondary border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/60"
              />
            </div>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Explore
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
