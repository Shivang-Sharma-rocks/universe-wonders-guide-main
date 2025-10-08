import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setMsg("Please enter a valid email.");
      return;
    }
    // demo-only: show a confirmation
    setMsg(`Subscribed ${email} (demo).`);
    setEmail("");
  }

  return (
    <footer className="bg-neutral-900 text-neutral-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-600 to-sky-400 flex items-center justify-center">
                <span className="text-xl">🌌</span>
              </div>
              <div>
                <div className="text-lg font-bold">Cosmic Wonders</div>
                <div className="text-sm text-neutral-300">Exploring the Universe, One Wonder at a Time.</div>
              </div>
            </div>

            <p className="text-sm text-neutral-300">High-quality articles, imagery and interactive tools about space and astronomy.</p>

            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <label htmlFor="footer-email" className="sr-only">Email</label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full rounded border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-100"
              />
              <Button type="submit" className="whitespace-nowrap">Subscribe</Button>
            </form>
            {msg && <div className="text-sm text-neutral-300">{msg}</div>}
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase text-neutral-300">Explore</h4>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/discoveries">Discoveries</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/image-gallery">Image Gallery</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/resources">Resources</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/educational-materials">Educational Materials</Link>
                </Button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase text-neutral-300">Company</h4>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/our-mission">Our Mission</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/press">Press</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/careers">Careers</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/team">Team</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/partners">Partners</Link>
                </Button>
              </li>
            </ul>

            <div className="mt-4 text-sm text-neutral-400">
              <div>Contact: <a href="mailto:info@cosmicwonders.org" className="text-neutral-300 underline">info@cosmicwonders.org</a></div>
              <div className="mt-2">Offices: Bengaluru · Pasadena · Paris</div>
            </div>

            <div className="mt-4">
              <div className="mb-2 text-xs text-neutral-400">Partners</div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-neutral-800 flex items-center justify-center">🔭</div>
                <div className="h-8 w-8 rounded bg-neutral-800 flex items-center justify-center">🏫</div>
                <div className="h-8 w-8 rounded bg-neutral-800 flex items-center justify-center">🌐</div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase text-neutral-300">Legal & Connect</h4>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/privacy-policy">Privacy Policy</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/terms">Terms of Service</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-neutral-300/90 hover:text-white">
                  <Link to="/contact">Contact</Link>
                </Button>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-3">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="text-neutral-300 hover:text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M22 5.92c-.66.29-1.37.48-2.11.57a3.63 3.63 0 0 0-6.19 2.48c0 .29.03.57.1.84A10.3 10.3 0 0 1 3.16 4.9a3.62 3.62 0 0 0 1.12 4.83c-.52-.02-1.02-.16-1.45-.4v.04c0 1.68 1.2 3.08 2.8 3.41-.47.12-.96.14-1.46.05.41 1.28 1.6 2.2 3.01 2.23A7.27 7.27 0 0 1 2 18.57 10.24 10.24 0 0 0 7.29 20c6.03 0 9.34-4.97 9.34-9.29v-.42c.64-.46 1.2-1.03 1.64-1.68-.58.26-1.2.43-1.83.51z" />
                </svg>
              </a>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="text-neutral-300 hover:text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.16 1.8.16v2h-1c-1 0-1.3.62-1.3 1.2V12h2.3l-.37 3H14v7A10 10 0 0 0 22 12z" />
                </svg>
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-neutral-300 hover:text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.2A4.8 4.8 0 1 0 16.8 13 4.8 4.8 0 0 0 12 8.2zm6.5-3.7a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-800 pt-6 text-sm text-neutral-400">
          <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
            <div>© 2025 Cosmic Wonders. All rights reserved.</div>
            <div className="flex gap-4">
              <Link to="/sitemap" className="hover:text-white">Sitemap</Link>
              <Link to="/privacy-policy" className="hover:text-white">Privacy</Link>
              <Link to="/terms" className="hover:text-white">Terms</Link>
              <Link to="/accessibility" className="hover:text-white">Accessibility</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
