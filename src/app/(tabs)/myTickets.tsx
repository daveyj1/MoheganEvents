import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { PurchaseCard } from "@/components";
import { colors, text } from "@/constants/theme";
import { getEvents, type Event } from "@/data/events";
import { getPurchases, type Purchase } from "@/data/purchases";

type Order = {
  purchase: Purchase;
  event: Event;
};

// Ticket screen where the user sees their purchased tickets and can interact with them
export default function MyTicketsScreen() {
  const [orders, setOrders] = useState<Order[] | null>(null);

  // Loads ticket purchases from local async storage
  useFocusEffect(
    useCallback(() => {
      loadOrders().then(setOrders);
    }, []),
  );

  if (orders === null) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator />
      </View>
    );
  }

  // Empty state for no purchases
  if (orders.length === 0) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={text.body}>No tickets yet.</Text>
      </View>
    );
  }

  // Renders ticket item list
  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.list}
      data={orders}
      keyExtractor={(order) => order.purchase.id}
      renderItem={({ item }) => (
        <PurchaseCard
          purchaseId={item.purchase.id}
          event={item.event}
          count={item.purchase.count}
        />
      )}
    />
  );
}

// Finds purchased tickets from async storage that are available in event data
async function loadOrders(): Promise<Order[]> {
  const [purchases, events] = await Promise.all([getPurchases(), getEvents()]);

  const orders: Order[] = [];
  for (const purchase of purchases) {
    const event = events.find((e) => e.id === purchase.eventId);
    if (event) orders.push({ purchase, event });
  }

  return orders.reverse();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
  list: {
    padding: 16,
    gap: 16,
  },
});
