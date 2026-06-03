import { Heart, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function VenueCard({ venue }) {
  return (
    <article className="overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <Link to={`/venues/${venue.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-field">
          <img
            src={venue.image}
            alt={venue.name}
            onError={(event) => {
              event.currentTarget.src = '/venue-fallback.svg';
            }}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-lg bg-white px-3 py-1 text-xs font-extrabold text-ink">
            {venue.badge}
          </span>
          <button className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-lg bg-white text-ink">
            <Heart size={17} />
          </button>
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold leading-tight">{venue.name}</h3>
              <p className="mt-2 flex items-center gap-1 text-sm text-black/55">
                <MapPin size={15} />
                {venue.distance} - {venue.area}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-lg bg-field px-2 py-1 text-xs font-extrabold">
              <Star size={14} fill="currentColor" />
              {venue.rating}
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {venue.sports.map((sport) => (
              <span key={sport} className="rounded-lg bg-black/[0.04] px-2.5 py-1 text-xs font-bold text-black/62">
                {sport}
              </span>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-black/8 pt-4">
            <span className="text-sm font-extrabold">{venue.price}</span>
            <span className="text-sm font-bold text-clay">Book slot</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
