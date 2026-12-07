import { ALL_TYPES } from '@/constants/eventTypes';
import { ALL_CATEGORIES } from '@/constants/promoCategories';
import { ALL_VENUES } from '@/constants/venues';
import type { Event } from '@/data/events';


export type EventFilters = {
  searchText?: string;
  type?: string;
  venue?: string;
  promoCategory?: string;
  startDate?: string | null;
  endDate?: string | null;
};


// Utility file used to filter the events data based on filters set by the user
export function filterEvents(events: Event[], filters: EventFilters): Event[] {
  const {
    searchText = '',
    type = ALL_TYPES,
    venue = ALL_VENUES,
    promoCategory = ALL_CATEGORIES,
    startDate = null,
    endDate = null,
  } = filters;

  const query = searchText.trim().toLowerCase();

  return events.filter((event) => {
    const tags = event.cqTags.map((tag) => tag.value);

    const matchesType = type === ALL_TYPES || event.category === type;

    const matchesVenue = venue === ALL_VENUES || event.location === venue || tags.includes(venue);

    const matchesCategory = promoCategory === ALL_CATEGORIES || tags.includes(promoCategory);

    const fields = [event.title, event.artist, event.category, event.location];
    const matchesSearch =
      query === '' || fields.some((field) => field?.toLowerCase().includes(query));

    const matchesDates = startDate === null || isInRange(event, startDate, endDate ?? startDate);

    return matchesType && matchesVenue && matchesCategory && matchesSearch && matchesDates;
  });
}


// Dates are compared as "YYYY-MM-DD" text, which sorts the same as the dates themselves.
function isInRange(event: Event, rangeStart: string, rangeEnd: string): boolean {
  const eventStart = event.startDate.slice(0, 10); // "2026-12-05T16:00:00" -> "2026-12-05"
  const eventEnd = event.endDate.slice(0, 10);

  if (event.ongoing) {
    return eventStart <= rangeEnd;
  }

  const lastDay = eventEnd > eventStart ? eventEnd : eventStart;

  return eventStart <= rangeEnd && lastDay >= rangeStart;
}
