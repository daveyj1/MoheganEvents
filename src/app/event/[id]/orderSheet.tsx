import { useState } from "react";
import { Pressable, StyleSheet, View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, text } from "@/constants/theme";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PrimaryButton } from "@/components";
import { addPurchase } from "@/data/purchases";

// Form sheet where the user sees the prices of their order and quantity of tickets before purchase
export default function OrderSheet() {
  const [count, setCount] = useState<number>(0);
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <Text style={text.header2}>Order Summary</Text>
      <View style={styles.rowContainer}>
        <Text style={text.header}>Tickets</Text>
        <Text style={text.body}>$XX.XX</Text>
        <View style={styles.counter}>
          <Pressable
            onPress={() => setCount((c) => Math.max(0, c - 1))}
            disabled={count === 0}
            accessibilityRole="button"
            accessibilityLabel="Remove one ticket"
            hitSlop={8}>
            <Ionicons
              name="remove-circle-outline"
              size={32}
              color={count === 0 ? colors.lightGray : colors.pink}
            />
          </Pressable>
          <Text style={styles.count}>{count}</Text>
          <Pressable
            onPress={() => setCount((c) => c + 1)}
            accessibilityRole="button"
            accessibilityLabel="Add one ticket"
            hitSlop={8}>
            <Ionicons name="add-circle-outline" size={32} color={colors.pink} />
          </Pressable>
        </View>
      </View>
      <View>
        <View style={styles.rowContainer}>
          <Text style={text.header}>Total</Text>
          <Text style={text.header}>$XX.XX</Text>
        </View>
        <View style={styles.rowContainer}>
          <Text style={text.subText}>Subtotal</Text>
          <Text style={text.subText}>$XX.XX</Text>
        </View>
        <View style={styles.rowContainer}>
          <Text style={text.subText}>Fees</Text>
          <Text style={text.subText}>$XX.XX</Text>
        </View>
      </View>
      <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
        <PrimaryButton
          title={"Purchase - $XX.XX"}
          disabled={count === 0}
          onPress={async () => {
            await addPurchase(id, count);
            router.dismissTo({
              pathname: "/event/[id]",
              params: { id, purchasedCount: String(count) },
            });
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    paddingTop: 24,
    gap: 8,
  },
  counter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  count: {
    ...text.header,
    minWidth: 24,
    textAlign: "center",
  },
  footer: {
    marginTop: "auto",
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
