import type { FormEvent } from "react";
import { company, partnership } from "./Content";

export default function Footer() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Website enquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section id="contact" className="bg-birch">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 font-display text-lg font-bold text-fjord">The partnership</p>
            <h2 className="mb-4 max-w-2xl font-display text-4xl leading-tight font-bold text-fjord">
              {partnership.title}
            </h2>
            <p className="m-0 max-w-2xl text-lg">{partnership.intro}</p>
          </div>
          <form
            className="grid gap-4 rounded-md border border-fjord/15 bg-white/45 p-5 sm:p-6"
            onSubmit={handleSubmit}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-fjord">
                Name
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="h-11 rounded-sm border border-fjord/20 bg-birch px-3 text-ink outline-none transition-colors focus:border-fjord focus:ring-2 focus:ring-fjord/20"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-fjord">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="h-11 rounded-sm border border-fjord/20 bg-birch px-3 text-ink outline-none transition-colors focus:border-fjord focus:ring-2 focus:ring-fjord/20"
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-medium text-fjord">
              Message
              <textarea
                name="message"
                required
                rows={4}
                className="resize-y rounded-sm border border-fjord/20 bg-birch px-3 py-3 text-ink outline-none transition-colors focus:border-fjord focus:ring-2 focus:ring-fjord/20"
              />
            </label>
            <button
              type="submit"
              className="min-h-11 rounded-sm bg-fjord px-5 py-3 font-medium text-birch transition-colors hover:bg-fjord/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fjord"
            >
              Send message
            </button>
          </form>
        </div>
      </section>
      <footer className="bg-fjord text-birch">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="grid gap-8 border-b border-birch/20 pb-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <a
                href="/"
                aria-label={`${company.name} home`}
                className="inline-flex items-center gap-3 font-display text-xl font-bold text-birch no-underline"
              >
                <span className="flex size-9 items-center justify-center rounded-full border border-birch/30">
                  <span className="size-3 rounded-full bg-lingon" aria-hidden="true" />
                </span>
                {company.name}
              </a>
              <p className="mt-4 max-w-sm text-sm text-birch/70">
                Practical support for startups and SMEs across Finland and the Nordic markets.
              </p>
            </div>
            <nav aria-label="Footer navigation" className="grid content-start gap-3 text-sm">
              <p className="mb-1 font-display font-bold text-birch">Explore</p>
              <a className="text-birch/70 no-underline hover:text-birch" href="#about">About</a>
              <a className="text-birch/70 no-underline hover:text-birch" href="#services">Services</a>
              <a className="text-birch/70 no-underline hover:text-birch" href="#method">How we work</a>
              <a className="text-birch/70 no-underline hover:text-birch" href="#packages">Packages</a>
            </nav>
            <nav aria-label="Legal and support" className="grid content-start gap-3 text-sm">
              <p className="mb-1 font-display font-bold text-birch">Support</p>
              <a className="text-birch/70 no-underline hover:text-birch" href="#contact">Contact</a>
              <a className="text-birch/70 no-underline hover:text-birch" href="#faq">FAQ</a>
              <a className="text-birch/70 no-underline hover:text-birch" href="#privacy">Privacy policy</a>
              <a className="text-birch/70 no-underline hover:text-birch" href="#terms">Terms</a>
              <a className="text-birch/70 no-underline hover:text-birch" href="#cookies">Cookies</a>
            </nav>
          </div>

          <div className="flex flex-col gap-5 pt-7 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="m-0 text-birch/65">
              © 2026 {company.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a className="text-birch/80 no-underline hover:text-birch" href={`mailto:${company.email}`}>
                {company.email}
              </a>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit us on Facebook"
                  className="flex size-9 items-center justify-center rounded-full border border-birch/30 text-birch transition-colors hover:border-birch hover:bg-birch hover:text-fjord"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5H16.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3H10v8h3.5Z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit us on Instagram"
                  className="flex size-9 items-center justify-center rounded-full border border-birch/30 text-birch transition-colors hover:border-birch hover:bg-birch hover:text-fjord"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
