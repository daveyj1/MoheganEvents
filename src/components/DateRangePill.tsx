import { Pressable, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, text } from "@/constants/theme";
import { formatDateRange } from "@/utils/formatDate";

type DateRangePillProps = {
  startDate: string;
  endDate: string | null;
  onClear: () => void;
};

// Pill component inside of the filters drop down to show the selected dates
export function DateRangePill({
  startDate,
  endDate,
  onClear,
}: DateRangePillProps) {
  const label = formatDateRange(startDate, endDate);

  return (
    <Pressable
      onPress={onClear}
      style={styles.pill}
      accessibilityRole="button"
      accessibilityLabel={`Clear date filter, ${label}`}>
      <Text style={styles.label}>{label}</Text>
      <Ionicons name="close" size={18} color={colors.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 2,
    borderColor: colors.pink,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.pink,
  },
  label: {
    ...text.body,
    color: colors.white,
  },
});
