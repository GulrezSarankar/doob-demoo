import { venues } from '../data/venues.js';

export function filterVenues({ query = '', sport = 'All', maxDistance = 10 } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return venues.filter((venue) => {
    const distanceValue = Number.parseFloat(venue.distance);
    const matchesDistance = distanceValue <= maxDistance;
    const matchesSport = sport === 'All' || venue.sports.includes(sport);
    const matchesQuery =
      !normalizedQuery ||
      venue.name.toLowerCase().includes(normalizedQuery) ||
      venue.area.toLowerCase().includes(normalizedQuery) ||
      venue.sports.some((item) => item.toLowerCase().includes(normalizedQuery));

    return matchesDistance && matchesSport && matchesQuery;
  });
}
