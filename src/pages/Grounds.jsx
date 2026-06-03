import VenueGrid from '../components/VenueGrid.jsx';
import { venues } from '../data/venues.js';

export default function Grounds() {
  return (
    <section className="app-shell pt-6 sm:pt-10">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase text-court">Ground network</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Demo grounds for every kind of match.</h1>
          <p className="mt-4 text-sm leading-6 text-black/58 sm:text-base sm:leading-7">
            This page shows how dedicated ground discovery can look: big venue photography, sport tags,
            pricing, amenities, and a clear path into details.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=1200&q=80"
          alt="Football ground"
          className="h-[230px] w-full rounded-lg object-cover sm:h-[320px]"
        />
      </div>
      <div className="mt-10">
        <VenueGrid venues={venues.filter((venue) => venue.sports.some((sport) => ['Football', 'Box Cricket', 'Cricket Nets'].includes(sport)))} />
      </div>
    </section>
  );
}
