import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Star } from 'lucide-react';
import BookingPanel from '../components/BookingPanel.jsx';
import { venues } from '../data/venues.js';

export default function VenueDetail() {
  const { venueId } = useParams();
  const venue = venues.find((item) => item.id === venueId);

  if (!venue) {
    return (
      <section className="app-shell py-16">
        <h1 className="text-3xl font-extrabold">Venue not found</h1>
        <Link to="/play" className="mt-4 inline-flex text-sm font-bold text-clay">
          Back to venues
        </Link>
      </section>
    );
  }

  return (
    <section className="app-shell pt-5 sm:pt-8">
      <Link to="/play" className="inline-flex items-center gap-2 text-sm font-extrabold text-black/58">
        <ArrowLeft size={17} />
        Back to venues
      </Link>

      <div className="mt-5 grid gap-6 lg:mt-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <img
          src={venue.image}
          alt={venue.name}
          onError={(event) => {
            event.currentTarget.src = '/venue-fallback.svg';
          }}
          className="h-[260px] w-full rounded-lg object-cover sm:h-[340px] lg:h-[420px]"
        />
        <div>
          <span className="rounded-lg bg-lime px-3 py-1 text-xs font-extrabold">{venue.badge}</span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{venue.name}</h1>
          <p className="mt-3 flex items-start gap-2 text-sm text-black/58 sm:items-center sm:text-base">
            <MapPin size={18} />
            {venue.distance} - {venue.area}
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm font-bold sm:text-base">
            <Star size={18} fill="currentColor" />
            {venue.rating} rating from {venue.reviews} demo reviews
          </p>
          <p className="mt-5 text-sm leading-6 text-black/62 sm:text-base sm:leading-7">{venue.description}</p>
          <div className="mt-6 flex items-center gap-2 text-sm font-bold text-black/62">
            <Clock size={18} />
            {venue.timings}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {venue.amenities.map((amenity) => (
              <span key={amenity} className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-bold">
                {amenity}
              </span>
            ))}
          </div>
          <a
            href="#book-slot"
            className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-lg bg-clay px-6 text-sm font-extrabold text-white sm:w-auto"
          >
            Book slot
          </a>
        </div>
      </div>

      <BookingPanel venue={venue} />
    </section>
  );
}
