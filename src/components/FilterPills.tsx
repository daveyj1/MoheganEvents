import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors, text } from "@/constants/theme";

type FilterPillsProps = {
  options: string[];
  selected?: string;
  onSelect?: (option: string) => void;
};

// Pill components used to show the user which filters are actively selected
export function FilterPills({ options, selected, onSelect }: FilterPillsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.row}>
      {options.map((option) => {
        const isSelected = option === selected;
        if (onSelect === undefined) {
          return (
            <View key={option} style={styles.pill}>
              <Text style={styles.pillText}>{option}</Text>
            </View>
          );
        }

        return (
          <Pressable
            key={option}
            onPress={() => onSelect(option)}
            style={[styles.pill, isSelected && styles.pillSelected]}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}>
            <Text
              style={[styles.pillText, isSelected && styles.pillTextSelected]}>
              {option}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    flexShrink: 0,
    width: "100%",
  },
  row: {
    gap: 8,
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  pill: {
    borderWidth: 2,
    borderColor: colors.pink,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "white",
  },
  pillSelected: {
    backgroundColor: colors.pink,
  },
  pillText: {
    ...text.body,
  },
  pillTextSelected: {
    color: colors.white,
  },
});
