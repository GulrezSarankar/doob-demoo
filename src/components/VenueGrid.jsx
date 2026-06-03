import VenueCard from './VenueCard.jsx';

export default function VenueGrid({ venues }) {
  if (!venues.length) {
    return (
      <div className="mt-8 rounded-lg border border-dashed border-black/20 bg-white px-6 py-12 text-center">
        <h3 className="text-xl font-extrabold">No venues found</h3>
        <p className="mt-2 text-sm text-black/55">Try changing the sport, distance, or search text.</p>
      </div>
    );
  }

  return (
    <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {venues.map((venue) => (
        <VenueCard key={venue.id} venue={venue} />
      ))}
    </div>
  );
}
