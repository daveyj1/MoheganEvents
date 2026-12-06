import { Stack } from "expo-router";
import { colors } from "../constants/theme";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Events",
          headerTransparent: false,
          headerStyle: { backgroundColor: colors.purple },
          headerTitleStyle: { color: colors.white },
          headerTintColor: colors.white,
        }}
      />
      <Stack.Screen
        name="event/[id]" // matches the file src/app/event/[id].tsx
        options={{
          title: "Event Details",
          headerTransparent: false,
          headerStyle: { backgroundColor: colors.purple },
          headerTitleStyle: { color: colors.white },
          headerTintColor: colors.white,
        }}
      />
      <Stack.Screen
        name="event/[id]/tickets" // matches src/app/event/[id]/tickets.tsx
        options={{
          presentation: "formSheet",
          sheetAllowedDetents: [0.4],
          sheetGrabberVisible: true,
          sheetCornerRadius: 24,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="event/[id]/confirmation" // matches src/app/event/[id]/confirmation.tsx
        options={{
          headerShown: false,
          title: "Confirmation",
          headerTransparent: false,
          headerStyle: { backgroundColor: colors.purple },
          headerTitleStyle: { color: colors.white },
          headerTintColor: colors.white,
          headerBackVisible: false,
          gestureEnabled: false,
        }}
      />
    </Stack>
  );
}
