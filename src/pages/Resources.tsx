import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";

const DEMO_NASA_API_KEY = "DEMO_KEY"; // rate-limited demo key provided by NASA

type ApodData = {
  date: string;
  explanation: string;
  media_type: "image" | "video";
  service_version?: string;
  title: string;
  url: string;
  hdurl?: string;
};

type MarsPhoto = {
  id: number;
  sol: number;
  camera: { name: string; full_name: string };
  img_src: string;
  earth_date: string;
  rover: { name: string };
};

function NASAExplorer() {
  const [apiKey, setApiKey] = useState<string>(DEMO_NASA_API_KEY);
  const [mode, setMode] = useState<"apod" | "mars">("apod");

  // APOD
  const [apodDate, setApodDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [apod, setApod] = useState<ApodData | null>(null);

  // Mars
  const [rover, setRover] = useState<string>("curiosity");
  const [sol, setSol] = useState<number>(1000);
  const [marsPhotos, setMarsPhotos] = useState<MarsPhoto[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch today's APOD on first render
    if (mode === "apod") {
      fetchApod();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchApod() {
    setError(null);
    setLoading(true);
    try {
      const url = new URL("https://api.nasa.gov/planetary/apod");
      url.searchParams.set("api_key", apiKey || DEMO_NASA_API_KEY);
      url.searchParams.set("date", apodDate);
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data: ApodData = await res.json();
      setApod(data);
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  async function fetchMars() {
    setError(null);
    setLoading(true);
    try {
      const url = new URL(`https://api.nasa.gov/mars-photos/api/v1/rovers/${rover}/photos`);
      url.searchParams.set("api_key", apiKey || DEMO_NASA_API_KEY);
      url.searchParams.set("sol", String(sol));
      url.searchParams.set("page", "1");
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const json = await res.json();
      setMarsPhotos(json.photos || []);
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg border p-4">
      <h4 className="mb-2 text-xl font-semibold">NASA Explorer (APOD & Mars Rover)</h4>
      <p className="mb-4 text-sm text-muted-foreground">Use a NASA API key or the demo key. Demo is rate-limited.</p>

      <div className="mb-4 grid gap-2 sm:grid-cols-2">
        <label className="flex flex-col">
          <span className="text-xs text-muted-foreground">API Key</span>
          <input value={apiKey} onChange={(e) => setApiKey(e.target.value)} className="mt-1 rounded border px-2 py-1" />
        </label>

        <div className="flex items-end gap-2">
          <label className="flex-1">
            <span className="text-xs text-muted-foreground">Mode</span>
            <select value={mode} onChange={(e) => setMode(e.target.value as any)} className="mt-1 w-full rounded border px-2 py-1">
              <option value="apod">APOD (Astronomy Picture of the Day)</option>
              <option value="mars">Mars Rover Photos</option>
            </select>
          </label>
        </div>
      </div>

      {mode === "apod" ? (
        <div>
          <div className="mb-3 flex items-end gap-3">
            <label className="flex-1">
              <span className="text-xs text-muted-foreground">Date</span>
              <input type="date" value={apodDate} onChange={(e) => setApodDate(e.target.value)} className="mt-1 w-full rounded border px-2 py-1" />
            </label>
            <button onClick={fetchApod} disabled={loading} className="rounded bg-accent px-4 py-2 text-accent-foreground">
              {loading ? "Loading..." : "Fetch APOD"}
            </button>
          </div>

          {error && <div className="mb-3 rounded bg-destructive/10 p-2 text-destructive">{error}</div>}

          {apod && (
            <div>
              <h5 className="mb-2 text-lg font-semibold">{apod.title}</h5>
              <div className="mb-2 text-xs text-muted-foreground">{apod.date}</div>
              {apod.media_type === "image" ? (
                <img src={apod.hdurl || apod.url} alt={apod.title} className="mb-3 w-full rounded object-contain" />
              ) : (
                <div className="mb-3">(Video) <a className="text-blue-500 underline" href={apod.url} target="_blank" rel="noreferrer">Open</a></div>
              )}
              <p className="text-sm text-muted-foreground">{apod.explanation}</p>
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="mb-3 flex items-end gap-3">
            <label>
              <span className="text-xs text-muted-foreground">Rover</span>
              <select value={rover} onChange={(e) => setRover(e.target.value)} className="mt-1 rounded border px-2 py-1">
                <option value="curiosity">Curiosity</option>
                <option value="opportunity">Opportunity</option>
                <option value="spirit">Spirit</option>
              </select>
            </label>

            <label>
              <span className="text-xs text-muted-foreground">Sol (Martian day)</span>
              <input type="number" value={sol} onChange={(e) => setSol(Number(e.target.value))} className="mt-1 w-24 rounded border px-2 py-1" />
            </label>

            <button onClick={fetchMars} disabled={loading} className="rounded bg-accent px-4 py-2 text-accent-foreground">
              {loading ? "Loading..." : "Fetch Photos"}
            </button>
          </div>

          {error && <div className="mb-3 rounded bg-destructive/10 p-2 text-destructive">{error}</div>}

          {marsPhotos.length === 0 && !loading && <div className="text-sm text-muted-foreground">No photos found for selected sol/rover.</div>}

          {marsPhotos.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {marsPhotos.slice(0, 12).map((p) => (
                <figure key={p.id} className="overflow-hidden rounded border">
                  <a href={p.img_src} target="_blank" rel="noreferrer">
                    <img src={p.img_src} alt={`Mars ${p.camera.full_name}`} className="h-48 w-full object-cover" />
                  </a>
                  <figcaption className="p-2 text-xs text-muted-foreground">
                    {p.rover.name} • {p.camera.full_name} • {p.earth_date}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const Resources = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h2 className="mb-4 text-3xl font-bold">Resources</h2>
        <p className="mb-6 text-muted-foreground">Curated reading, tools, and datasets for learners and researchers.</p>

        <section className="mb-8">
          <h3 className="mb-2 text-2xl font-semibold">Learning</h3>
          <ul className="list-disc pl-6 text-muted-foreground">
            <li>
              <a className="text-blue-500 underline" href="https://exoplanets.nasa.gov/" target="_blank" rel="noopener noreferrer">
                NASA Exoplanet Archive
              </a>
              — searchable catalog of confirmed exoplanets and associated light curves, spectra and publications.
            </li>
            <li>
              <a className="text-blue-500 underline" href="https://www.esa.int/" target="_blank" rel="noopener noreferrer">
                European Space Agency
              </a>
              — ESA mission pages, news, and learning resources.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h3 className="mb-2 text-2xl font-semibold">NASA Resources (official)</h3>
          <ul className="list-disc pl-6 text-muted-foreground">
            <li>
              <a className="text-blue-500 underline" href="https://api.nasa.gov/" target="_blank" rel="noopener noreferrer">
                NASA Open APIs
              </a>
              — programmatic access to imagery, datasets, and services (requires a free API key). Useful endpoints: APOD, Mars Rover Photos, EONET, Near Earth Object Web Service.
            </li>
            <li>
              <a className="text-blue-500 underline" href="https://images.nasa.gov/" target="_blank" rel="noopener noreferrer">
                NASA Image and Video Library
              </a>
              — high-resolution images and video assets with metadata and download options.
            </li>
            <li>
              <a className="text-blue-500 underline" href="https://archive.stsci.edu/" target="_blank" rel="noopener noreferrer">
                MAST / HST & JWST Archives
              </a>
              — Mikulski Archive for Space Telescopes: Hubble, JWST data and tools for searching and download.
            </li>
            <li>
              <a className="text-blue-500 underline" href="https://ssd.jpl.nasa.gov/" target="_blank" rel="noopener noreferrer">
                JPL Solar System Dynamics
              </a>
              — ephemerides, small-body data, and prediction tools.
            </li>
            <li>
              <a className="text-blue-500 underline" href="https://pds.nasa.gov/" target="_blank" rel="noopener noreferrer">
                Planetary Data System (PDS)
              </a>
              — peer-reviewed planetary mission data (calibrated, well-documented archives).
            </li>
            <li>
              <a className="text-blue-500 underline" href="https://data.nasa.gov/" target="_blank" rel="noopener noreferrer">
                NASA Open Data Portal
              </a>
              — catalog of datasets and APIs across NASA centers.
            </li>
            <li>
              <a className="text-blue-500 underline" href="https://apod.nasa.gov/" target="_blank" rel="noopener noreferrer">
                APOD — Astronomy Picture of the Day
              </a>
              — daily curated imagery with short educational descriptions (also available via the NASA APIs).
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h3 className="mb-2 text-2xl font-semibold">Data & Tools</h3>
          <ul className="list-disc pl-6 text-muted-foreground">
            <li>
              Sky surveys and archives: SDSS, Pan-STARRS, Gaia (queryable via their respective APIs or TAP/ADQL endpoints).
            </li>
            <li>
              Gravitational-wave catalogs: public LIGO/Virgo/KAGRA event catalogs and data products.
            </li>
            <li>
              Useful NASA tools: "Eyes on the Solar System" (visualization), Worldview (satellite imagery viewer).
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h3 className="mb-2 text-2xl font-semibold">Try NASA APIs</h3>
          <div className="mb-4">
            <NASAExplorer />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Resources;
