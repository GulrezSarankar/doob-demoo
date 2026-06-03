import { useState } from 'react';
import { MapPin, Menu, Search, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'For you', to: '/' },
  { label: 'Play', to: '/play' },
  { label: 'Grounds', to: '/grounds' },
  { label: 'Bookings', to: '/bookings' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 glass-nav">
      <div className="app-shell flex h-16 items-center gap-3 sm:h-20 sm:gap-4">
        <NavLink to="/" className="flex min-w-fit items-center" aria-label="doob home">
          <img src="/doob-logo.svg" alt="doob" className="h-9 w-auto sm:h-11" />
        </NavLink>

        <button className="hidden h-10 items-center gap-2 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-ink shadow-sm md:flex">
          <MapPin size={17} />
          Kuwait City
        </button>

        <nav className="hide-scrollbar hidden flex-1 items-center justify-center gap-1 overflow-x-auto lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  isActive ? 'bg-ink text-white' : 'text-black/70 hover:bg-black/5 hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto hidden h-11 w-full max-w-sm items-center gap-3 rounded-lg border border-black/10 bg-white px-4 shadow-sm md:flex">
          <Search size={18} className="text-black/45" />
          <span className="truncate text-sm text-black/45">Search venues, sports, events</span>
        </div>

        <button
          onClick={() => setIsOpen((current) => !current)}
          className="ml-auto grid h-10 w-10 place-items-center rounded-lg border border-black/10 bg-white lg:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <div className="app-shell grid max-h-[calc(100vh-64px)] gap-2 overflow-y-auto py-4">
            <button className="flex h-11 items-center gap-2 rounded-lg bg-field px-3 text-sm font-semibold text-ink">
              <MapPin size={17} />
              Kuwait City
            </button>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-sm font-semibold ${
                    isActive ? 'bg-ink text-white' : 'text-black/70 hover:bg-black/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
