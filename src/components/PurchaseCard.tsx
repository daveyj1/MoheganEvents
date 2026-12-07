import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { colors, text } from "@/constants/theme";
import { getImageUrl, type Event } from "@/data/events";
import { formatDateTime } from "@/utils/formatDate";

type PurchaseCardProps = {
  purchaseId: string;
  event: Event;
  count: number;
};

// Tile to display purchased tickets on My Tickets screen
export function PurchaseCard({ purchaseId, event, count }: PurchaseCardProps) {
  return (
    <Link
      href={{ pathname: "/ticket/[id]", params: { id: purchaseId } }}
      asChild>
      <Pressable style={styles.card} accessibilityRole="link">
        <Image
          source={{ uri: getImageUrl(event.carousel) }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={event.title}
        />
        <View style={styles.details}>
          <Text style={text.header}>{event.title}</Text>
          <Text style={styles.dateTime}>{formatDateTime(event.startDate)}</Text>
          <Text style={text.body}>
            {count} {count === 1 ? "ticket" : "tickets"}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderRadius: 16,
    borderColor: colors.pink,
    overflow: "hidden",
    backgroundColor: colors.white,
  },
  image: {
    width: "100%",
    aspectRatio: 1440 / 500,
    backgroundColor: colors.pinkBackground,
  },
  details: {
    padding: 12,
    gap: 4,
  },
  dateTime: {
    ...text.header,
    color: colors.pink,
  },
});
