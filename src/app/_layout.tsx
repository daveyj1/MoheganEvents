import { Stack } from "expo-router";
import { getFocusedRouteNameFromRoute } from "expo-router/react-navigation";
import { colors } from "../constants/theme";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={({ route }) => ({
          headerShown: false,
          title:
            getFocusedRouteNameFromRoute(route) === "tickets"
              ? "My Tickets"
              : "Events",
        })}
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
        name="ticket/[id]" // matches src/app/ticket/[id].tsx (one order's ticket)
        options={{
          title: "Ticket",
          headerTransparent: false,
          headerStyle: { backgroundColor: colors.purple },
          headerTitleStyle: { color: colors.white },
          headerTintColor: colors.white,
          headerShadowVisible: false, // no line between the header and the purple screen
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
