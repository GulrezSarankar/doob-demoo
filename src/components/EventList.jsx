import { CalendarDays } from 'lucide-react';
import { events } from '../data/venues.js';

export default function EventList() {
  return (
    <section className="app-shell mt-10 sm:mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase text-court">Upcoming</p>
          <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">Demo sports events</h2>
        </div>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {events.map((event) => (
          <article key={event.title} className="rounded-lg border border-black/10 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-lime text-ink">
                <CalendarDays size={20} />
              </span>
              <div>
                <p className="text-sm font-extrabold">{event.date}</p>
                <p className="text-xs font-semibold text-black/48">{event.spots}</p>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-extrabold">{event.title}</h3>
            <p className="mt-2 text-sm text-black/55">{event.venue}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
