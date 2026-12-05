import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, View } from "react-native";
import { EventTile } from "@/components/EventTile";
import { colors } from "../constants/theme";
import { getEvents, type Event } from "../data/events";

export default function Index() {
  const [events, setEvents] = useState<Event[] | null>(null);

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  if (events === null) {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={events.slice(0, 20)}
        keyExtractor={(event) => event.id}
        renderItem={({ item }) => <EventTile event={item} />}
        numColumns={2}
        columnWrapperStyle={{ gap: 8 }}
        contentContainerStyle={{ gap: 8, padding: 8 }}
        style={{ width: "100%" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
});
