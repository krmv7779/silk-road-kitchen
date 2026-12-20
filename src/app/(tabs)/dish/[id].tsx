import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { DishPicture } from "@/components/dish-picture";
import { colors, font, spacing } from "@/constants/theme";
import { getMenuItem } from "@/data/menu";
import { formatUZS } from "@/utils/format";

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dish = getMenuItem(id);

  if (!dish) {
    return (
      <View style={styles.screen}>
        <Text style={styles.text}>Dish not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={{ alignItems: "center" }}>
        <DishPicture emoji={dish.emoji} size={180} />
      </View>
      <View style={styles.titleRow}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.price}>{formatUZS(dish.price)}</Text>
      </View>
      <Text style={styles.time}>Cooking time: {dish.prepTime} min</Text>
      <Text style={styles.text}>{dish.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.m },
  titleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: spacing.l },
  name: { fontSize: font.title, fontWeight: "bold", color: colors.text, flexShrink: 1 },
  price: { fontSize: font.large, fontWeight: "bold", color: colors.primary },
  time: { fontSize: font.small, color: colors.muted, marginTop: spacing.s },
  text: { fontSize: font.normal, color: colors.text, marginTop: spacing.m, lineHeight: 26 },
});
