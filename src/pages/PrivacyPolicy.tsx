import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";

const NASA_PRIVACY_URL = "https://www.nasa.gov/privacy";

const PrivacyPolicy = () => {
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function loadNasaPrivacy() {
    setError(null);
    setLoading(true);
    setContent(null);
    try {
      const res = await fetch(NASA_PRIVACY_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      setContent(text);
    } catch (err: any) {
      setError("Unable to fetch NASA Privacy Policy from the client (CORS may block). Use the official link below.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h2 className="mb-4 text-3xl font-bold">Privacy Policy</h2>

        <section className="mb-6">
          <p className="mb-2 text-muted-foreground">
            This page provides a reference to NASA's official Privacy Policy. For authoritative and up-to-date
            information, view NASA's official page.
          </p>

          <p className="mb-4 text-sm text-muted-foreground">
            Official NASA Privacy page: <a href={NASA_PRIVACY_URL} target="_blank" rel="noreferrer" className="text-blue-500 underline">{NASA_PRIVACY_URL}</a>
          </p>

          <div className="flex items-center gap-3">
            <button onClick={loadNasaPrivacy} disabled={loading} className="rounded bg-accent px-4 py-2 text-accent-foreground">
              {loading ? "Loading..." : "Load NASA Privacy Policy (client)"}
            </button>
            <a href={NASA_PRIVACY_URL} target="_blank" rel="noreferrer" className="text-sm text-blue-500 underline">Open NASA Privacy in new tab</a>
          </div>

          {error && <div className="mt-3 rounded bg-destructive/10 p-3 text-destructive">{error}</div>}
        </section>

        <section>
          {content ? (
            <div className="prose max-w-none overflow-auto rounded border p-4 bg-white text-black" dangerouslySetInnerHTML={{ __html: content }} />
          ) : (
            <div className="rounded border">
              <iframe src={NASA_PRIVACY_URL} title="NASA Privacy" className="h-96 w-full" />
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
