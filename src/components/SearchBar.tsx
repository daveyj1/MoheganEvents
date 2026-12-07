import { StyleSheet, TextInput, View } from "react-native";
import { colors, text } from "@/constants/theme";

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
};

// Search bar used on the main events screen
export function SearchBar({ value, onChangeText }: SearchBarProps) {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        placeholder="Search events"
        placeholderTextColor={colors.lightGray}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="while-editing"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 8,
    width: "100%",
  },
  input: {
    ...text.body,
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: colors.pink,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
