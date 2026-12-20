import { useRouter } from "expo-router";
import { Pressable, Text } from "react-native";

type Props = {
  fallback: "/" | "/menu" | "/bookings";
};

// Header button "‹ Back". If there is no screen to go back to, open the fallback tab.
export function BackButton({ fallback }: Props) {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => (router.canGoBack() ? router.back() : router.replace(fallback))}
      style={{ paddingHorizontal: 16, paddingVertical: 8 }}
    >
      <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "bold" }}>‹ Back</Text>
    </Pressable>
  );
}
