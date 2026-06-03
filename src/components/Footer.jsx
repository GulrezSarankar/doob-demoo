import { Facebook, Instagram, Mail, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-black/10 bg-ink text-white">
      <div className="app-shell grid gap-10 py-12 lg:grid-cols-[1.1fr_0.8fr_0.8fr]">
        <div>
          <img src="/doob-logo.svg" alt="doob" className="h-12 w-auto rounded bg-white px-2 py-1" />
          <p className="mt-3 max-w-md text-sm leading-6 text-white/68">
            Demo marketplace landing pages for sports venue discovery, bookings, events, and ground listings.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, index) => (
              <button key={index} className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-white">
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-4 grid gap-2 text-sm text-white/68">
            <a href="/play">Book a court</a>
            <a href="/grounds">Grounds</a>
            <a href="/about">For venue owners</a>
            <a href="/contact">Support</a>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Get the app</h3>
          <div className="mt-4 flex items-center gap-3 rounded-lg bg-white p-3 text-ink">
            <div className="grid h-16 w-16 place-items-center rounded-md bg-[repeating-linear-gradient(45deg,#111_0_4px,#fff_4px_8px)]" />
            <div>
              <p className="text-sm font-bold">Scan to download</p>
              <p className="mt-1 text-xs text-black/55">iOS and Android demo CTA</p>
            </div>
          </div>
          <button className="mt-4 flex h-11 items-center gap-2 rounded-lg bg-lime px-4 text-sm font-extrabold text-ink">
            <Mail size={17} />
            Partner with us
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/45">
        Demo project only. Built for portfolio and landing page reference use.
      </div>
    </footer>
  );
}
