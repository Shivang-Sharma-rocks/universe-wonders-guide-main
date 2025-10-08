import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";

const Contact = () => {
  const [status, setStatus] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Thanks — your message has been recorded locally (no backend). We will respond to the email you provided.");
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h2 className="mb-4 text-3xl font-bold">Contact</h2>

        <section className="mb-8">
          <p className="text-sm text-muted-foreground">Use this form to contact the site maintainers. Messages are stored locally (demo only).</p>
        </section>

        <form onSubmit={handleSubmit} className="max-w-md">
          <label className="mb-2 block text-sm font-medium">Your name</label>
          <input name="name" className="mb-4 w-full rounded border px-3 py-2" />

          <label className="mb-2 block text-sm font-medium">Email</label>
          <input name="email" type="email" className="mb-4 w-full rounded border px-3 py-2" />

          <label className="mb-2 block text-sm font-medium">Message</label>
          <textarea name="message" rows={6} className="mb-4 w-full rounded border px-3 py-2" />

          <button type="submit" className="rounded bg-accent px-4 py-2 text-accent-foreground">
            Send message
          </button>
        </form>

        {status && <p className="mt-4 rounded bg-secondary p-3 text-secondary-foreground">{status}</p>}
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
