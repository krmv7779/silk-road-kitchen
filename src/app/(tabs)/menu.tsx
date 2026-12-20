import { useRouter } from "expo-router";
import { Pressable, SectionList, StyleSheet, Text, View } from "react-native";

import { DishPicture } from "@/components/dish-picture";
import { colors, font, spacing } from "@/constants/theme";
import { CATEGORIES, MENU } from "@/data/menu";
import { total } from "@/models/types";
import { useBooking } from "@/state/booking-context";
import { formatUZS } from "@/utils/format";

const sections = CATEGORIES.map((category) => ({
  title: category,
  data: MENU.filter((item) => item.category === category),
}));

export default function MenuScreen() {
  const router = useRouter();
  const { cart, addToCart } = useBooking();

  const dishCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const quantityOf = (id: string) => cart.find((item) => item.menuItem.id === id)?.quantity ?? 0;

  return (
    <View style={styles.screen}>
      <SectionList
        contentContainerStyle={{ padding: spacing.m, paddingBottom: 100 }}
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => <Text style={styles.category}>{section.title}</Text>}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => router.push(`/dish/${item.id}`)}>
            <DishPicture emoji={item.emoji} size={64} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{formatUZS(item.price)}</Text>
              {quantityOf(item.id) > 0 && <Text style={styles.inCart}>In pre-order: {quantityOf(item.id)}</Text>}
            </View>
            <Pressable
              accessibilityLabel={`Add ${item.name}`}
              style={styles.plus}
              onPress={() => addToCart(item, 1)}
            >
              <Text style={styles.plusText}>+</Text>
            </Pressable>
          </Pressable>
        )}
      />

      {dishCount > 0 && (
        <Pressable style={styles.bar} onPress={() => router.push("/pre-order")}>
          <Text style={styles.barText}>
            Pre-order: {dishCount} {dishCount === 1 ? "dish" : "dishes"} · {formatUZS(total({ items: cart }))}
          </Text>
          <Text style={styles.barText}>›</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  category: {
    fontSize: font.large,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: spacing.m,
    marginBottom: spacing.s,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    marginBottom: 10,
  },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: font.normal, fontWeight: "bold", color: colors.text },
  price: { fontSize: font.small, color: colors.muted, marginTop: 4 },
  inCart: { fontSize: 15, color: colors.success, fontWeight: "600", marginTop: 2 },
  plus: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  plusText: { fontSize: 30, color: "#FFFFFF", fontWeight: "bold", marginTop: -2 },
  bar: {
    position: "absolute",
    left: spacing.m,
    right: spacing.m,
    bottom: spacing.m,
    minHeight: 60,
    borderRadius: 16,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  barText: { color: "#FFFFFF", fontSize: font.normal, fontWeight: "bold" },
});
