import { Pressable, StyleSheet, Text } from "react-native";
import { colors, text } from "@/constants/theme";

type PrimaryButtonProps = {
  title: string;
  onPress?: () => void;
  backgroundColor?: string;
  textColor?: string;
};

export function PrimaryButton({
  title,
  onPress,
  backgroundColor,
  textColor,
}: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        backgroundColor !== undefined && { backgroundColor },
        pressed && styles.pressed,
      ]}
      accessibilityRole="button">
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
  title: {
    ...text.header,
    color: colors.white,
  },
});
