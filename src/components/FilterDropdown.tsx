import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, text } from "@/constants/theme";
import { BottomSheet } from "./BottomSheet";

type FilterDropdownProps = {
  label: string;
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
};

// Filter drop downs used for the different values in the filter bottom sheet
export function FilterDropdown({
  label,
  options,
  selected,
  onSelect,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { height } = useWindowDimensions();

  return (
    <View style={styles.container}>
      <Text style={text.subText}>{label}</Text>

      <Pressable
        onPress={() => setIsOpen(true)}
        style={({ pressed }) => [styles.field, pressed && styles.fieldPressed]}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selected}`}
        accessibilityHint="Opens a list of options">
        <Text style={[text.body, styles.value]} numberOfLines={1}>
          {selected}
        </Text>
        <Ionicons name="chevron-down" size={20} color={colors.pink} />
      </Pressable>
      <BottomSheet
        visible={isOpen}
        title={label}
        onClose={() => setIsOpen(false)}>
        <FlatList
          data={options}
          keyExtractor={(option) => option}
          style={{ maxHeight: height * 0.6 }}
          renderItem={({ item }) => {
            const isSelected = item === selected;
            return (
              <Pressable
                onPress={() => {
                  onSelect(item);
                  setIsOpen(false);
                }}
                style={({ pressed }) => [
                  styles.option,
                  pressed && styles.optionPressed,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}>
                <Text
                  style={[
                    text.body,
                    styles.optionText,
                    isSelected && styles.optionTextSelected,
                  ]}>
                  {item}
                </Text>
                {isSelected && (
                  <Ionicons name="checkmark" size={22} color={colors.pink} />
                )}
              </Pressable>
            );
          }}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 4,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 2,
    borderColor: colors.pink,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  fieldPressed: {
    backgroundColor: colors.pinkBackground,
  },
  value: {
    flex: 1,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  optionPressed: {
    backgroundColor: colors.pinkBackground,
  },
  optionText: {
    flex: 1,
  },
  optionTextSelected: {
    fontWeight: "bold",
    color: colors.pink,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.lightGray,
    marginLeft: 16,
  },
});
