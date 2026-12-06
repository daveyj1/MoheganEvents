import savedDescriptions from '../../descriptions.json';

// Event descriptions saved ahead of time by `npm run descriptions`
// (scripts/build-descriptions.ts), keyed by event id. null = the page had none.
const descriptions: Record<string, string | null> = savedDescriptions;

// Descriptions shorter than this are usually just a label like "novelle Lounge"
// or "On-Sale: Now", so we show the placeholder instead.
const MIN_LENGTH = 100;

// Demo-only filler text for events that have no real description.
export const PLACEHOLDER_DESCRIPTION =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\n\n' +
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

// The real description if we have a useful one, otherwise the placeholder.
export function getDescription(eventId: string): string {
  const description = descriptions[eventId];
  if (description && description.length >= MIN_LENGTH) return description;
  return PLACEHOLDER_DESCRIPTION;
}
