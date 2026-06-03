import { useEffect, useState } from 'react';
import { CalendarCheck, Clock, MapPin, ReceiptText, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function formatMoney(value) {
  return `Rs ${Math.round(value).toLocaleString('en-IN')}`;
}

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setBookings(JSON.parse(window.localStorage.getItem('doob-bookings') || '[]'));
  }, []);

  function clearBookings() {
    window.localStorage.removeItem('doob-bookings');
    setBookings([]);
  }

  return (
    <section className="app-shell pt-6 sm:pt-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase text-court">Demo account</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">My bookings</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-black/58">
            These frontend-only bookings are saved in your browser local storage for demo presentation.
          </p>
        </div>
        {bookings.length ? (
          <button
            onClick={clearBookings}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-black/10 bg-white px-4 text-sm font-extrabold"
          >
            <Trash2 size={17} />
            Clear demo data
          </button>
        ) : null}
      </div>

      {bookings.length ? (
        <div className="mt-8 grid gap-4">
          {bookings.map((booking) => (
          <article key={booking.id} className="rounded-lg border border-black/10 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-field text-court">
                      <ReceiptText size={21} />
                    </span>
                    <div>
                      <h2 className="text-xl font-extrabold">{booking.venue}</h2>
                      <p className="mt-1 text-sm font-bold text-black/45">{booking.id}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-2 rounded-lg bg-field px-3 py-2 text-sm font-bold">
                      <CalendarCheck size={16} />
                      {booking.date}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-lg bg-field px-3 py-2 text-sm font-bold">
                      <Clock size={16} />
                      {booking.slot} for {booking.duration} hr
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-lg bg-field px-3 py-2 text-sm font-bold">
                      <MapPin size={16} />
                      {booking.sport}
                    </span>
                  </div>
                </div>

                <div className="rounded-lg bg-ink px-4 py-4 text-white sm:px-5 lg:min-w-56">
                  <p className="text-xs font-bold uppercase text-white/50">Amount</p>
                  <p className="mt-1 text-2xl font-extrabold">{formatMoney(booking.total)}</p>
                  <p className="mt-2 text-xs text-white/55">
                    {booking.players} players - {booking.name}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-lg border border-dashed border-black/20 bg-white px-4 py-12 text-center sm:px-6 sm:py-14">
          <CalendarCheck size={36} className="mx-auto text-court" />
          <h2 className="mt-4 text-2xl font-extrabold">No demo bookings yet</h2>
          <p className="mt-2 text-sm text-black/55">Open a venue detail page and confirm a slot to see it here.</p>
          <Link
            to="/play"
            className="mt-5 inline-flex h-11 items-center rounded-lg bg-clay px-5 text-sm font-extrabold text-white"
          >
            Browse venues
          </Link>
        </div>
      )}
    </section>
  );
}
