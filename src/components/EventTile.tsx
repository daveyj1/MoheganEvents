import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { colors, text } from "@/constants/theme";
import { getImageUrl, type Event } from "@/data/events";
import { formatDate } from "@/utils/formatDate";
import { formatTime } from "@/utils/formatTime";
import { PromoPill } from "./PromoPill";

type EventTileProps = {
  event: Event;
};

// Tile component used on the main screen to showcase events
// Data for these was gathered from the Mohegan Sun events page
export function EventTile({ event }: EventTileProps) {
  return (
    <Link href={{ pathname: "/event/[id]", params: { id: event.id } }} asChild>
      <Pressable style={styles.card} accessibilityRole="link">
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: getImageUrl(event.carousel) }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={event.title}
          />
        </View>
        <View>
          <View style={styles.dateBar}>
            <Text style={styles.dateText}>{formatDate(event.startDate)}</Text>
          </View>
          <View style={styles.details}>
            <Text style={text.header}>{event.title}</Text>
            {event.dropdown === "Promo" && <PromoPill />}
            {event?.location && (
              <Text style={text.body}>
                {formatTime(event.startDate)} at {event.location}
              </Text>
            )}
          </View>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 16,
    borderColor: colors.pink,
    overflow: "hidden",
    backgroundColor: "white",
  },
  imageContainer: {
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    aspectRatio: 480 / 289,
  },
  dateBar: {
    backgroundColor: colors.purple,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: "row",
  },
  dateText: {
    ...text.header,
    color: colors.white,
  },
  details: {
    padding: 8,
    gap: 4,
  },
});
