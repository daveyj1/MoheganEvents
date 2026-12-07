import { Pressable, StyleSheet, Text } from "react-native";
import { colors, text } from "@/constants/theme";

type PrimaryButtonProps = {
  title: string;
  onPress?: () => void;
  backgroundColor?: string;
  textColor?: string;
  disabled?: boolean;
};

// Primary button used throughout the application
export function PrimaryButton({
  title,
  onPress,
  backgroundColor,
  textColor,
  disabled = false,
}: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        backgroundColor !== undefined && { backgroundColor },
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled }}>
      <Text
        style={[styles.title, textColor !== undefined && { color: textColor }]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.purple,
    borderRadius: 999,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.4,
  },
  title: {
    ...text.header,
    color: colors.white,
  },
});
