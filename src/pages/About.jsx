import { Building2, CalendarCheck, Users } from 'lucide-react';

export default function About() {
  return (
    <section className="app-shell pt-10">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase text-court">About the project</p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight">A complete sports booking landing page concept.</h1>
        <p className="mt-5 text-base leading-7 text-black/62">
          doob is a React and Tailwind demo inspired by modern local discovery platforms. It includes listing
          pages, sport filters, venue detail pages, event blocks, partner CTAs, and reusable components.
        </p>
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {[
          { icon: Building2, title: 'Venue listings', text: 'Showcase courts, turfs, cricket nets, arenas, and club spaces.' },
          { icon: CalendarCheck, title: 'Slot booking UI', text: 'Detail pages include pricing, timings, amenities, and demo slots.' },
          { icon: Users, title: 'Community events', text: 'Promote tournaments, leagues, mixers, and coaching sessions.' },
        ].map((item) => (
          <article key={item.title} className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
            <item.icon size={28} className="text-court" />
            <h2 className="mt-4 text-xl font-extrabold">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-black/58">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
