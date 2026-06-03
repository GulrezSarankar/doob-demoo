import { SlidersHorizontal } from 'lucide-react';

const distances = [2, 5, 10];

export default function FilterBar({ maxDistance, onDistanceChange }) {
  return (
    <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
      <button className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-black/10 bg-white px-3 text-sm font-bold sm:px-4">
        <SlidersHorizontal size={16} />
        Filters
      </button>
      {distances.map((distance) => (
        <button
          key={distance}
          onClick={() => onDistanceChange(distance)}
          className={`h-10 rounded-lg border px-3 text-sm font-bold sm:px-4 ${
            maxDistance === distance ? 'border-court bg-court text-white' : 'border-black/10 bg-white text-black/68'
          }`}
        >
          Under {distance} km
        </button>
      ))}
    </div>
  );
}
