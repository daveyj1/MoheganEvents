import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PrimaryButton, PromoPill } from "@/components";
import { colors, text } from "@/constants/theme";
import { getEvents, getImageUrl, type Event } from "@/data/events";
import { getDescription } from "@/data/descriptions";
import { formatDateTime } from "@/utils/formatDate";

const PURCHASE_DELAY_MS = 1500;

// Screen for user to view event details after selecting an event tile on the home screen
// and proceeds to the purchase flow from inside the detail screen
export default function EventDetailsScreen() {
  const { id, purchasedCount } = useLocalSearchParams<{
    id: string;
    purchasedCount?: string;
  }>();
  const insets = useSafeAreaInsets();
  const [event, setEvent] = useState<Event | null | undefined>(undefined);
  const isPurchasing = purchasedCount !== undefined;

  // Subscribes to id and purchased count to check when the user purchases a ticket from the order sheet
  // to simulate an API call of the purchase
  useEffect(() => {
    if (purchasedCount === undefined) return;

    const timer = setTimeout(() => {
      router.setParams({ purchasedCount: undefined });
      router.push({
        pathname: "/event/[id]/confirmation",
        params: { id, count: purchasedCount },
      });
    }, PURCHASE_DELAY_MS);

    return () => clearTimeout(timer);
  }, [id, purchasedCount]);

  // Loads the event list and matches the ID passed into the screen to find the event to display details for
  useEffect(() => {
    getEvents().then((events) => {
      setEvent(events.find((e) => e.id === id) ?? null);
    });
  }, [id]);

  // Loading state
  if (event === undefined) {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
      </View>
    );
  }

  // Empty state
  if (event === null) {
    return (
      <View style={styles.container}>
        <Text style={text.body}>Event not found.</Text>
      </View>
    );
  }

  const isPromo = event.dropdown === "Promo";

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          headerBackVisible: !isPurchasing,
          gestureEnabled: !isPurchasing,
        }}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: isPromo ? insets.bottom : 0 }}>
        <Image
          source={{ uri: getImageUrl(event.carousel) }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={event.title}
        />
        <View style={styles.content}>
          <Text style={styles.dateTime}>{formatDateTime(event.startDate)}</Text>
          <View style={styles.titleRow}>
            <Text style={[text.header2, styles.title]}>{event.title}</Text>
            {isPromo && <PromoPill style={styles.promoPill} />}
          </View>
          <Text style={styles.description}>{getDescription(event.id)}</Text>
        </View>
      </ScrollView>
      {!isPromo && (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
          <PrimaryButton
            title={"Get Tickets"}
            onPress={() =>
              router.push({
                pathname: "/event/[id]/orderSheet",
                params: { id: event.id },
              })
            }
          />
        </View>
      )}
      {isPurchasing && (
        <View
          style={[StyleSheet.absoluteFill, styles.overlay]}
          accessibilityViewIsModal
          accessibilityLabel="Processing your purchase">
          <ActivityIndicator size="large" color={colors.white} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.lightGray,
  },
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    width: "100%",
    aspectRatio: 1440 / 500,
    backgroundColor: colors.pinkBackground,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  title: {
    flex: 1,
  },
  promoPill: {
    marginTop: 4,
  },
  dateTime: {
    ...text.header,
    color: colors.pink,
  },
  description: {
    ...text.body,
    fontWeight: "normal",
    lineHeight: 22,
  },
});
