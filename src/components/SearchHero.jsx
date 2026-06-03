import { MapPin, Search, SlidersHorizontal } from 'lucide-react';

export default function SearchHero({ query, onQueryChange }) {
  return (
    <section className="app-shell pt-4 sm:pt-8">
      <div className="relative overflow-hidden rounded-lg bg-ink text-white">
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1600&q=80"
          alt="Football players playing on a modern turf ground"
          onError={(event) => {
            event.currentTarget.src = '/football-hero-fallback.svg';
          }}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/10" />
        <div className="relative min-h-[430px] max-w-3xl px-4 py-8 sm:min-h-[380px] sm:px-8 sm:py-12 lg:px-12">
          <div className="inline-flex max-w-full items-center gap-2 rounded-lg bg-white/14 px-3 py-2 text-xs font-semibold backdrop-blur sm:text-sm">
            <MapPin size={16} />
            Playing near Kuwait City
          </div>
          <h1 className="mt-6 max-w-[12ch] text-3xl font-extrabold leading-tight sm:max-w-none sm:text-5xl lg:text-6xl">
            Book courts, turfs,Football Grounds and cricket grounds .
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/78 sm:mt-5 sm:text-base sm:leading-7">
            Discover nearby sports venues, compare demo slots, and explore local events from one clean landing page system.
          </p>
          <div className="mt-7 flex max-w-2xl flex-col gap-2 rounded-lg bg-white p-2 shadow-soft sm:mt-8 sm:flex-row sm:gap-3">
            <label className="flex min-h-12 flex-1 items-center gap-3 px-3 text-ink">
              <Search size={20} className="text-black/45" />
              <input
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder="Search for badminton, turf, cricket..."
                className="w-full min-w-0 bg-transparent text-sm font-medium outline-none placeholder:text-black/40"
              />
            </label>
            <button className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-clay px-5 text-sm font-extrabold text-white sm:w-auto">
              <SlidersHorizontal size={18} />
              Find venues
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
