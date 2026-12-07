import { useEffect, useState } from "react";
import { Animated, Image, StyleSheet } from "react-native";
import { colors } from "@/constants/theme";

type SplashScreenProps = {
  onFinish: () => void;
};

const SHOW_FOR_MS = 1500;
const FADE_MS = 400;

// Splash screen that renders over the navigation stack on load and disappears after a short time
export function SplashScreen({ onFinish }: SplashScreenProps) {
  const [opacity] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: FADE_MS,
        useNativeDriver: true,
      }).start(onFinish);
    }, SHOW_FOR_MS);

    return () => clearTimeout(timer);
  }, [opacity, onFinish]);

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, styles.container, { opacity }]}>
      <Image
        source={require("../../assets/Logo-Mohegan_Sun-185x100.png")}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="Mohegan Sun"
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.purple,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 185,
    aspectRatio: 185 / 100,
  },
});
