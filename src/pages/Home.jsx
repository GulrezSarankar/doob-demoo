import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Trophy, Zap } from 'lucide-react';
import SearchHero from '../components/SearchHero.jsx';
import SportsStrip from '../components/SportsStrip.jsx';
import VenueGrid from '../components/VenueGrid.jsx';
import EventList from '../components/EventList.jsx';
import { filterVenues } from '../utils/filters.js';

export default function Home() {
  const [query, setQuery] = useState('');
  const [sport, setSport] = useState('All');
  const featuredVenues = useMemo(() => filterVenues({ query, sport, maxDistance: 5 }).slice(0, 3), [query, sport]);

  return (
    <>
      <SearchHero query={query} onQueryChange={setQuery} />
      <SportsStrip activeSport={sport} onSelect={setSport} />

      <section className="app-shell mt-10 sm:mt-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-court">Near you</p>
            <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">Featured venues</h2>
          </div>
          <Link to="/play" className="inline-flex items-center gap-2 text-sm font-extrabold text-clay">
            See all venues
            <ArrowRight size={17} />
          </Link>
        </div>
        <VenueGrid venues={featuredVenues} />
      </section>

      <section className="app-shell mt-10 grid gap-4 sm:mt-14 lg:grid-cols-3">
        {[
          { icon: Zap, title: 'Quick slot discovery', text: 'Search by sport, distance, and venue name with demo listing data.' },
          { icon: ShieldCheck, title: 'Venue-first UI', text: 'Every ground has amenities, photos, ratings, timings, and slot CTAs.' },
          { icon: Trophy, title: 'Events ready', text: 'Promote tournaments, mixers, leagues, and training sessions from the same system.' },
        ].map((item) => (
          <article key={item.title} className="rounded-lg bg-field p-5 sm:p-6">
            <item.icon size={26} className="text-court" />
            <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-black/58">{item.text}</p>
          </article>
        ))}
      </section>

      <EventList />
    </>
  );
}
