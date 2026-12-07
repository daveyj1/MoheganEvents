import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors, text } from "@/constants/theme";
import { getEvents, type Event } from "@/data/events";
import { getPurchase, removePurchase, type Purchase } from "@/data/purchases";
import { formatDateTime } from "@/utils/formatDate";

type Ticket = {
  purchase: Purchase;
  event: Event;
};

// Screen where use can look at a purchased ticket and buy more of the same event
// or sell the ticket (Remove it from the async storage)
export default function TicketScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [ticket, setTicket] = useState<Ticket | null | undefined>(undefined);

  // Loads the ticket from async storage and matches it to an event in the event data
  useFocusEffect(
    useCallback(() => {
      loadTicket(id).then(setTicket);
    }, [id]),
  );

  // Loading State
  if (ticket === undefined) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator color={colors.white} />
      </View>
    );
  }

  // Ticket not found state
  if (ticket === null) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.message}>Ticket not found.</Text>
      </View>
    );
  }

  const { purchase, event } = ticket;

  // Shows a modal to the user when tapping on the sell ticket button
  function confirmSell() {
    Alert.alert(
      "Sell tickets?",
      `Are you sure you want to sell your ${purchase.count} ${purchase.count === 1 ? "ticket" : "tickets"} to ${event.title}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes, sell",
          style: "destructive",
          onPress: async () => {
            await removePurchase(purchase.id);
            router.back();
          },
        },
      ],
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.ticket}>
        <View style={styles.details}>
          <Text style={text.header2}>{event.title}</Text>

          <Text style={styles.label}>Date & Time</Text>
          <Text style={text.header}>{formatDateTime(event.startDate)}</Text>

          <Text style={styles.label}>Venue</Text>
          <Text style={text.header}>{event.location ?? "Mohegan Sun"}</Text>

          <Text style={styles.label}>Admits</Text>
          <Text style={text.header}>
            {purchase.count} {purchase.count === 1 ? "guest" : "guests"}
          </Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.barcodeArea}>
          <Barcode code={purchase.id} />
          <Text style={styles.code}>{purchase.id}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <ActionRow
          icon="cash-outline"
          title="Sell Tickets"
          onPress={confirmSell}
        />
        <View style={styles.rowDivider} />
        <ActionRow
          icon="add-circle-outline"
          title="Buy More Tickets"
          onPress={() =>
            router.push({ pathname: "/event/[id]", params: { id: event.id } })
          }
        />
      </View>
    </ScrollView>
  );
}

// Quick links under the ticket for buying/selling tickets
function ActionRow({
  icon,
  title,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap; // any Ionicons name
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      accessibilityRole="button">
      <Ionicons name={icon} size={24} color={colors.pink} />
      <Text style={[text.header, styles.rowTitle]}>{title}</Text>
      <Ionicons name="chevron-forward" size={20} color={colors.lightGray} />
    </Pressable>
  );
}

// Builds a barcode based on the purchase id of the ticket
function Barcode({ code }: { code: string }) {
  return (
    <View style={styles.barcode} accessibilityLabel={`Barcode ${code}`}>
      {barWidths(code).map((width, i) => (
        <View
          key={i}
          style={{
            width,
            backgroundColor: i % 2 === 0 ? colors.gray : colors.white,
          }}
        />
      ))}
    </View>
  );
}

// Two stripes per character, each 2, 4 or 6 points wide
function barWidths(code: string): number[] {
  const widths: number[] = [];
  for (let i = 0; i < code.length; i++) {
    const n = code.charCodeAt(i);
    widths.push(2 * (1 + (n % 3)), 2 * (1 + ((n >> 2) % 3)));
  }
  return widths;
}

// Takes the ticket id and finds the matching data inside of the event data
async function loadTicket(id: string): Promise<Ticket | null> {
  const [purchase, events] = await Promise.all([getPurchase(id), getEvents()]);
  if (purchase === null) return null;

  const event = events.find((e) => e.id === purchase.eventId);
  if (event === undefined) return null;

  return { purchase, event };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.purple,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
  message: {
    ...text.body,
    color: colors.white,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  ticket: {
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: "hidden",
  },
  details: {
    padding: 20,
    gap: 4,
  },
  label: {
    ...text.subText,
    marginTop: 12,
  },
  divider: {
    borderTopWidth: 2,
    borderStyle: "dashed",
    borderColor: colors.lightGray,
    marginHorizontal: 16,
  },
  barcodeArea: {
    padding: 20,
    alignItems: "center",
    gap: 8,
  },
  barcode: {
    flexDirection: "row",
    height: 90,
  },
  actions: {
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  rowPressed: {
    backgroundColor: colors.pinkBackground,
  },
  rowTitle: {
    flex: 1,
  },
  rowDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.lightGray,
    marginLeft: 56,
  },
  code: {
    ...text.subText,
    fontSize: 12,
    letterSpacing: 1,
  },
});
