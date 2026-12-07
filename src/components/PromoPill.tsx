import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { colors, text } from "@/constants/theme";

type PromoPillProps = {
  style?: StyleProp<ViewStyle>;
};

// Small pill component used to label promo events on the main screen and the detail screen
export function PromoPill({ style }: PromoPillProps) {
  return (
    <View style={[styles.pill, style]}>
      <Text style={styles.label}>Promo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: "flex-start", // only as wide as its text, even inside a column
    borderRadius: 999,
    backgroundColor: colors.pink,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  label: {
    ...text.header,
    fontSize: 14,
    color: colors.white,
  },
});
