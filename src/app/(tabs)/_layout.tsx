import { Tabs } from "expo-router/js-tabs";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/constants/theme";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.purple },
        headerTitleStyle: { color: colors.white },
        headerTintColor: colors.white,
        tabBarActiveTintColor: colors.pink,
        tabBarInactiveTintColor: colors.lightGray,
      }}>
      <Tabs.Screen
        name="index" // matches (tabs)/index.tsx
        options={{
          title: "Events",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="calendar-outline"
              size={size}
              color={tabColor(focused)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="myTickets" // matches (tabs)/myTickets.tsx
        options={{
          title: "My Tickets",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="ticket-outline"
              size={size}
              color={tabColor(focused)}
            />
          ),
        }}
      />
    </Tabs>
  );
}

function tabColor(focused: boolean): string {
  return focused ? colors.pink : colors.lightGray;
}
