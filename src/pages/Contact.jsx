import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section className="app-shell pt-6 sm:pt-10">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase text-court">Contact</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Partner, list a venue, or ask for support.</h1>
          <div className="mt-8 grid gap-4">
            {[
              { icon: Mail, label: 'hello@doob.demo' },
              { icon: Phone, label: '+91 98765 43210' },
              { icon: MapPin, label: 'Gurugram, Haryana' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-sm font-bold text-black/62">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-field text-court">
                  <item.icon size={18} />
                </span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
        <form className="rounded-lg border border-black/10 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold">
              Name
              <input className="h-12 rounded-lg border border-black/10 px-3 outline-none focus:border-court" placeholder="Your name" />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Email
              <input className="h-12 rounded-lg border border-black/10 px-3 outline-none focus:border-court" placeholder="you@example.com" />
            </label>
          </div>
          <label className="mt-4 grid gap-2 text-sm font-bold">
            Message
            <textarea className="min-h-36 rounded-lg border border-black/10 p-3 outline-none focus:border-court" placeholder="Tell us what you need" />
          </label>
          <button type="button" className="mt-5 h-12 w-full rounded-lg bg-ink px-6 text-sm font-extrabold text-white sm:w-auto">
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
