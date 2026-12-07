import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PrimaryButton } from "@/components";
import { colors, text } from "@/constants/theme";
import { getEvents, type Event } from "@/data/events";
import { formatDateTime } from "@/utils/formatDate";

// Confirmation screen to display details of a ticket purchase
export default function ConfirmationScreen() {
  const { id, count } = useLocalSearchParams<{ id: string; count: string }>();
  const ticketCount = Number(count ?? 0);
  const insets = useSafeAreaInsets();
  const [event, setEvent] = useState<Event | null | undefined>(undefined);

  // Loads events from local storage and matches the event id to an event in the list
  useEffect(() => {
    getEvents().then((events) => {
      setEvent(events.find((e) => e.id === id) ?? null);
    });
  }, [id]);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 16 },
        ]}>
        {event === undefined && <ActivityIndicator color={colors.white} />}
        {event === null && <Text style={styles.message}>Event not found.</Text>}

        {event && (
          <>
            <Text style={styles.title}>
              {"You're all set! We hope you enjoy the event!"}
            </Text>
            <View style={styles.group}>
              <Text style={styles.sectionHeader}>Event Details</Text>
              <View style={styles.section}>
                <Text style={text.header2}>{event.title}</Text>
                <Text style={styles.dateTime}>
                  {formatDateTime(event.startDate)}
                </Text>
              </View>
            </View>
            <View style={styles.group}>
              <Text style={styles.sectionHeader}>Purchase Details</Text>
              <View style={styles.section}>
                <View style={styles.row}>
                  <Text style={text.header}>Tickets</Text>
                  <Text style={text.body}>{ticketCount}</Text>
                </View>
                <View style={styles.row}>
                  <Text style={text.header}>Total</Text>
                  <Text style={text.header}>$XX.XX</Text>
                </View>
              </View>
            </View>
          </>
        )}
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
        <PrimaryButton
          title={"Go to Home"}
          backgroundColor={colors.white}
          textColor={colors.purple}
          onPress={() => router.dismissAll()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.purple,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  group: {
    gap: 8,
  },
  title: {
    ...text.header2,
    color: colors.brightPink,
  },
  sectionHeader: {
    ...text.header,
    fontSize: 18,
    color: colors.white,
  },
  message: {
    ...text.body,
    color: colors.white,
  },
  section: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  dateTime: {
    ...text.header,
    color: colors.pink,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
});
