import { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, CreditCard, ShieldCheck, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';

const durations = [1, 1.5, 2, 3];
const addOns = [
  { id: 'equipment', label: 'Equipment rental', price: 120 },
  { id: 'coach', label: 'Coach assist', price: 350 },
  { id: 'refreshments', label: 'Refreshments', price: 180 },
];

function todayString(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

function formatMoney(value) {
  return `Rs ${Math.round(value).toLocaleString('en-IN')}`;
}

function saveDemoBooking(booking) {
  const stored = JSON.parse(window.localStorage.getItem('doob-bookings') || '[]');
  window.localStorage.setItem('doob-bookings', JSON.stringify([booking, ...stored].slice(0, 12)));
}

export default function BookingPanel({ venue }) {
  const [selectedSport, setSelectedSport] = useState(venue.sports[0]);
  const [selectedDate, setSelectedDate] = useState(todayString(1));
  const [selectedSlot, setSelectedSlot] = useState(venue.slots[0]);
  const [duration, setDuration] = useState(1);
  const [players, setPlayers] = useState(2);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [booking, setBooking] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '' });

  const subtotal = venue.basePrice * duration;
  const addOnTotal = useMemo(
    () => addOns.filter((item) => selectedAddOns.includes(item.id)).reduce((total, item) => total + item.price, 0),
    [selectedAddOns],
  );
  const platformFee = 49;
  const total = subtotal + addOnTotal + platformFee;
  const canBook = form.name.trim() && form.phone.trim() && form.email.trim() && selectedSlot;

  function toggleAddOn(addOnId) {
    setSelectedAddOns((current) =>
      current.includes(addOnId) ? current.filter((item) => item !== addOnId) : [...current, addOnId],
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!canBook) return;
    const nextBooking = {
      id: `SY-${Math.floor(100000 + Math.random() * 900000)}`,
      venueId: venue.id,
      venue: venue.name,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      sport: selectedSport,
      date: selectedDate,
      slot: selectedSlot,
      duration,
      players,
      total,
      createdAt: new Date().toISOString(),
    };
    saveDemoBooking(nextBooking);
    setBooking(nextBooking);
  }

  if (booking) {
    return (
      <section id="book-slot" className="mt-8 rounded-lg border border-black/10 bg-white p-4 shadow-sm sm:mt-10 sm:p-5">
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="rounded-lg bg-field p-4 sm:p-5">
            <CheckCircle2 size={36} className="text-court" />
            <h2 className="mt-4 text-xl font-extrabold sm:text-2xl">Slot booked for demo</h2>
            <p className="mt-2 text-sm leading-6 text-black/58">
              This confirmation is frontend-only, perfect for showing the booking journey in your project.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-black/48">Booking ID</p>
            <h3 className="mt-1 text-xl font-extrabold sm:text-2xl">{booking.id}</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ['Venue', venue.name],
                ['Player', booking.name],
                ['Sport', booking.sport],
                ['Date', booking.date],
                ['Slot', `${booking.slot} for ${booking.duration} hr`],
                ['Players', `${booking.players} players`],
                ['Amount', formatMoney(booking.total)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-black/10 p-3">
                  <p className="text-xs font-bold uppercase text-black/42">{label}</p>
                  <p className="mt-1 text-sm font-extrabold">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-3 sm:flex sm:flex-wrap">
              <button
                onClick={() => setBooking(null)}
                className="h-11 rounded-lg bg-ink px-5 text-sm font-extrabold text-white"
              >
                Book another slot
              </button>
              <Link
                to="/bookings"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-black/10 px-5 text-sm font-extrabold text-ink"
              >
                View my bookings
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="book-slot" className="mt-8 rounded-lg border border-black/10 bg-white p-4 shadow-sm sm:mt-10 sm:p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase text-court">Book slot</p>
          <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">Reserve your demo session</h2>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-field px-3 py-2 text-xs font-extrabold sm:text-sm">
          <ShieldCheck size={17} />
          Instant demo confirmation
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-extrabold">
              <CalendarDays size={18} />
              Select date
            </label>
            <div className="mt-3 grid grid-cols-1 gap-2 min-[420px]:grid-cols-3 sm:gap-3">
              {[1, 2, 3].map((offset) => {
                const date = todayString(offset);
                return (
                  <button
                    type="button"
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`h-11 rounded-lg border px-2 text-xs font-extrabold sm:h-12 sm:px-3 sm:text-sm ${
                      selectedDate === date ? 'border-court bg-court text-white' : 'border-black/10 bg-field'
                    }`}
                  >
                    {date}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-extrabold">Choose sport</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {venue.sports.map((sport) => (
                <button
                  type="button"
                  key={sport}
                  onClick={() => setSelectedSport(sport)}
                  className={`h-10 rounded-lg border px-4 text-sm font-extrabold ${
                    selectedSport === sport ? 'border-ink bg-ink text-white' : 'border-black/10 bg-white'
                  }`}
                >
                  {sport}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-extrabold">
              <Clock size={18} />
              Available slots
            </label>
            <div className="mt-3 grid grid-cols-2 gap-2 min-[420px]:grid-cols-3 sm:gap-3 lg:grid-cols-5">
              {venue.slots.map((slot) => (
                <button
                  type="button"
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`h-11 rounded-lg border text-xs font-extrabold sm:h-12 sm:text-sm ${
                    selectedSlot === slot ? 'border-clay bg-clay text-white' : 'border-black/10 bg-field'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            <label className="grid gap-2 text-sm font-extrabold">
              Duration
              <select
                value={duration}
                onChange={(event) => setDuration(Number(event.target.value))}
                className="h-12 rounded-lg border border-black/10 bg-white px-3 outline-none focus:border-court"
              >
                {durations.map((item) => (
                  <option key={item} value={item}>
                    {item} hr
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-extrabold">
              Players
              <input
                type="number"
                min="1"
                max="30"
                value={players}
                onChange={(event) => setPlayers(Number(event.target.value))}
                className="h-12 rounded-lg border border-black/10 px-3 outline-none focus:border-court"
              />
            </label>
          </div>

          <div>
            <p className="text-sm font-extrabold">Add-ons</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {addOns.map((addOn) => (
                <label
                  key={addOn.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm font-bold ${
                    selectedAddOns.includes(addOn.id) ? 'border-court bg-field' : 'border-black/10 bg-white'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedAddOns.includes(addOn.id)}
                    onChange={() => toggleAddOn(addOn.id)}
                    className="h-4 w-4 accent-[#18735e]"
                  />
                  <span>
                    {addOn.label}
                    <span className="block text-xs text-black/45">+ {formatMoney(addOn.price)}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            <label className="grid gap-2 text-sm font-extrabold">
              Name
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="h-12 rounded-lg border border-black/10 px-3 outline-none focus:border-court"
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-2 text-sm font-extrabold">
              Phone
              <input
                value={form.phone}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
                className="h-12 rounded-lg border border-black/10 px-3 outline-none focus:border-court"
                placeholder="+91 98765 43210"
              />
            </label>
            <label className="grid gap-2 text-sm font-extrabold sm:col-span-2">
              Email
              <input
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="h-12 rounded-lg border border-black/10 px-3 outline-none focus:border-court"
                placeholder="you@example.com"
              />
            </label>
            <label className="grid gap-2 text-sm font-extrabold sm:col-span-2">
              Notes
              <textarea
                value={form.notes}
                onChange={(event) => setForm({ ...form, notes: event.target.value })}
                className="min-h-24 rounded-lg border border-black/10 p-3 outline-none focus:border-court"
                placeholder="Team name, equipment needs, or special requests"
              />
            </label>
          </div>
        </div>

        <aside className="h-fit rounded-lg bg-field p-4 sm:p-5 lg:sticky lg:top-24">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-ink text-lime">
              <CreditCard size={21} />
            </span>
            <div>
              <h3 className="text-lg font-extrabold">Booking summary</h3>
              <p className="text-sm text-black/52">Pay at venue demo flow</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 text-sm">
            <div className="grid gap-1 min-[420px]:flex min-[420px]:justify-between min-[420px]:gap-3">
              <span className="text-black/58">Venue</span>
              <span className="text-right font-extrabold">{venue.name}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-black/58">Sport</span>
              <span className="font-extrabold">{selectedSport}</span>
            </div>
            <div className="grid gap-1 min-[420px]:flex min-[420px]:justify-between min-[420px]:gap-3">
              <span className="text-black/58">Date and time</span>
              <span className="text-right font-extrabold">
                {selectedDate}, {selectedSlot}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-black/58">Court fee</span>
              <span className="font-extrabold">{formatMoney(subtotal)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-black/58">Add-ons</span>
              <span className="font-extrabold">{formatMoney(addOnTotal)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-black/58">Platform fee</span>
              <span className="font-extrabold">{formatMoney(platformFee)}</span>
            </div>
          </div>

          <div className="mt-5 border-t border-black/10 pt-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-lg font-extrabold">Total</span>
              <span className="text-xl font-extrabold sm:text-2xl">{formatMoney(total)}</span>
            </div>
            <button
              type="submit"
              disabled={!canBook}
              className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-clay px-5 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:bg-black/25"
            >
              <UserRound size={18} />
              Confirm demo booking
            </button>
            <p className="mt-3 text-xs leading-5 text-black/48">
              No real payment is collected. This is a portfolio-ready booking interaction.
            </p>
          </div>
        </aside>
      </form>
    </section>
  );
}
