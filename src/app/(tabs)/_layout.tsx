import { Tabs } from "expo-router";
import { Text } from "react-native";

import { BackButton } from "@/components/back-button";
import { colors } from "@/constants/theme";

function TabIcon({ emoji }: { emoji: string }) {
  return <Text style={{ fontSize: 24 }}>{emoji}</Text>;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: { fontSize: 20, fontWeight: "bold" },
        tabBarActiveTintColor: colors.primary,
        tabBarLabelStyle: { fontSize: 14, fontWeight: "600" },
        tabBarStyle: { height: 70, paddingBottom: 8, paddingTop: 6 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Home", headerTitle: "Silk Road Kitchen", tabBarIcon: () => <TabIcon emoji="🏠" /> }}
      />
      <Tabs.Screen name="menu" options={{ title: "Menu", tabBarIcon: () => <TabIcon emoji="🍽️" /> }} />
      <Tabs.Screen
        name="bookings"
        options={{ title: "My Bookings", tabBarIcon: () => <TabIcon emoji="📅" /> }}
      />
      {/* Hidden screens: they keep the tab bar, but have no tab of their own */}
      <Tabs.Screen
        name="book"
        options={{ href: null, title: "Book a table", headerLeft: () => <BackButton fallback="/" /> }}
      />
      <Tabs.Screen
        name="pre-order"
        options={{ href: null, title: "Pre-order", headerLeft: () => <BackButton fallback="/menu" /> }}
      />
      <Tabs.Screen name="confirmed" options={{ href: null, title: "Booking confirmed" }} />
      <Tabs.Screen
        name="dish/[id]"
        options={{ href: null, title: "Dish details", headerLeft: () => <BackButton fallback="/menu" /> }}
      />
    </Tabs>
  );
}
