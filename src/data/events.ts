import data from '../../events.json';

export type EventTag = {
  key: string;
  value: string;
};

export type EventInvitation = {
  propertyId: string;
  groupType: string;
  groupCode: string;
  functionId: string;
};

export type Event = {
  id: string;
  title: string;
  artist: string;
  description: string;
  displayType: 'Event' | 'Promo';
  dropdown: 'Event' | 'Promo';
  category?: string;
  cqTags: EventTag[];
  startDate: string;
  endDate: string;
  allDayEvent: boolean;
  ongoing: boolean;
  ongoingDescription?: string;
  location?: string;
  locationURL?: string;
  imageLink: string;
  carousel: string;
  url: string;
  path: string;
  buttonText: string;
  hot?: 'true';
  redeemed: boolean;
  invitedEventIds: EventInvitation[];
};

const SITE_URL = 'https://mohegansun.com';

export function getImageUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

export async function getEvents(): Promise<Event[]> {
  return data.events as Event[];
}
