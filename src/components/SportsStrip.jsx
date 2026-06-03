import { sports } from '../data/venues.js';

export default function SportsStrip({ activeSport = 'All', onSelect = () => {} }) {
  return (
    <section className="app-shell mt-8 sm:mt-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase text-court">Explore sports</p>
          <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">Pick your game</h2>
        </div>
      </div>
      <div className="hide-scrollbar mt-5 flex gap-3 overflow-x-auto pb-2">
        <button
          onClick={() => onSelect('All')}
          className={`min-w-24 rounded-lg border px-3 py-3 text-left transition sm:min-w-28 sm:px-4 sm:py-4 ${
            activeSport === 'All' ? 'border-ink bg-ink text-white' : 'border-black/10 bg-white hover:border-black/25'
          }`}
        >
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-lime text-sm font-extrabold text-ink">ALL</span>
          <span className="mt-3 block text-sm font-extrabold">All Sports</span>
        </button>
        {sports.map((sport) => (
          <button
            key={sport.name}
            onClick={() => onSelect(sport.name)}
          className={`min-w-28 rounded-lg border px-3 py-3 text-left transition sm:min-w-32 sm:px-4 sm:py-4 ${
              activeSport === sport.name
                ? 'border-ink bg-ink text-white'
                : `border-black/10 ${sport.color} hover:border-black/25`
            }`}
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-sm font-extrabold text-ink shadow-sm">
              {sport.icon}
            </span>
            <span className="mt-3 block text-sm font-extrabold">{sport.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
