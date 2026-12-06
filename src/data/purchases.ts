import AsyncStorage from '@react-native-async-storage/async-storage';

// One ticket order. There's at most one per event: buying more adds to its count.
export type Purchase = {
  id: string; // unique per order; the ticket screen's URL and barcode use it
  eventId: string; // look the event up with getEvents() for its title, date, image...
  count: number; // how many tickets were bought (in total, if bought more than once)
  purchasedAt: string; // when the first tickets were bought, as an ISO date string: "2026-12-06T15:30:00.000Z"
};

// AsyncStorage is a simple key -> text store that stays on the phone between app launches.
// All orders are saved together under this one key as a JSON array.
const STORAGE_KEY = 'purchases';

// Every saved order, oldest first. An empty list if nothing has been bought yet.
export async function getPurchases(): Promise<Purchase[]> {
  const json = await AsyncStorage.getItem(STORAGE_KEY); // null if the key was never saved

  if (json === null) return [];

  try {
    return JSON.parse(json) as Purchase[];
  } catch {
    // The saved text isn't valid JSON (shouldn't happen). Start fresh instead of crashing.
    return [];
  }
}

// Saves tickets for an event and returns the order they're in.
// If there's already an order for this event, the new tickets are added to it
// (same id, so its ticket screen and barcode stay the same). Otherwise it's a new order.
// AsyncStorage can only replace a key's whole value, so: read the list, change it, write it back.
export async function addPurchase(eventId: string, count: number): Promise<Purchase> {
  const purchases = await getPurchases();
  const existing = purchases.find((p) => p.eventId === eventId);

  if (existing) {
    const updated: Purchase = { ...existing, count: existing.count + count };
    // Swap the old order for the updated one, keeping its place in the list
    await savePurchases(purchases.map((p) => (p.id === existing.id ? updated : p)));
    return updated;
  }

  const now = new Date();
  const purchase: Purchase = {
    // Time plus a random part, so two orders in the same millisecond still differ
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    eventId,
    count,
    purchasedAt: now.toISOString(),
  };
  await savePurchases([...purchases, purchase]);
  return purchase;
}

// Deletes an order (selling its tickets). Does nothing if there's no order with that id.
export async function removePurchase(id: string): Promise<void> {
  const purchases = await getPurchases();
  await savePurchases(purchases.filter((p) => p.id !== id));
}

function savePurchases(purchases: Purchase[]): Promise<void> {
  return AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(purchases));
}

// One saved order by its id, or null if there's no order with that id.
export async function getPurchase(id: string): Promise<Purchase | null> {
  const purchases = await getPurchases();
  return purchases.find((p) => p.id === id) ?? null;
}
