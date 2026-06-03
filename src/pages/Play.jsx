import { useMemo, useState } from 'react';
import FilterBar from '../components/FilterBar.jsx';
import SportsStrip from '../components/SportsStrip.jsx';
import VenueGrid from '../components/VenueGrid.jsx';
import SearchHero from '../components/SearchHero.jsx';
import { filterVenues } from '../utils/filters.js';

export default function Play() {
  const [query, setQuery] = useState('');
  const [sport, setSport] = useState('All');
  const [maxDistance, setMaxDistance] = useState(5);
  const filteredVenues = useMemo(() => filterVenues({ query, sport, maxDistance }), [query, sport, maxDistance]);

  return (
    <>
      <SearchHero query={query} onQueryChange={setQuery} />
      <SportsStrip activeSport={sport} onSelect={setSport} />
      <section className="app-shell mt-8 sm:mt-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-court">All sports venues</p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Book a ground near you</h1>
          </div>
          <p className="text-sm font-bold text-black/50">{filteredVenues.length} venues found</p>
        </div>
        <FilterBar maxDistance={maxDistance} onDistanceChange={setMaxDistance} />
        <VenueGrid venues={filteredVenues} />
      </section>
    </>
  );
}
