import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PrimaryButton } from "@/components";
import { colors, text } from "@/constants/theme";
import { getEvents, getImageUrl, type Event } from "@/data/events";
import { getDescription } from "@/data/descriptions";
import { formatDateTime } from "@/utils/formatDate";

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [event, setEvent] = useState<Event | null | undefined>(undefined);

  useEffect(() => {
    getEvents().then((events) => {
      setEvent(events.find((e) => e.id === id) ?? null);
    });
  }, [id]);

  if (event === undefined) {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
      </View>
    );
  }

  if (event === null) {
    return (
      <View style={styles.container}>
        <Text style={text.body}>Event not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.scroll}>
        <StatusBar style="light" />
        <Image
          source={{ uri: getImageUrl(event.carousel) }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={event.title}
        />
        <View style={styles.content}>
          <Text style={styles.dateTime}>{formatDateTime(event.startDate)}</Text>
          <Text style={text.header2}>{event.title}</Text>
          <Text style={styles.description}>{getDescription(event.id)}</Text>
        </View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
        <PrimaryButton
          title={"Get Tickets"}
          onPress={() =>
            router.push({
              pathname: "/event/[id]/tickets",
              params: { id: event.id },
            })
          }
        />
      </View>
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
