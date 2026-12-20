import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { BigButton } from "@/components/big-button";
import { DishPicture } from "@/components/dish-picture";
import { Stepper } from "@/components/stepper";
import { colors, font, spacing } from "@/constants/theme";
import { getMenuItem } from "@/data/menu";
import { useBooking } from "@/state/booking-context";
import { formatUZS } from "@/utils/format";

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dish = getMenuItem(id);
  const { addToCart } = useBooking();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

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

      <View style={styles.quantityRow}>
        <Text style={styles.label}>Quantity</Text>
        <Stepper
          value={quantity}
          onMinus={() => {
            setQuantity(Math.max(1, quantity - 1));
            setAdded(false);
          }}
          onPlus={() => {
            setQuantity(Math.min(20, quantity + 1));
            setAdded(false);
          }}
        />
      </View>

      <BigButton
        title={`Add to pre-order · ${formatUZS(dish.price * quantity)}`}
        onPress={() => {
          addToCart(dish, quantity);
          setAdded(true);
        }}
      />
      {added && <Text style={styles.added}>✓ Added to your pre-order</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.m, paddingBottom: 40 },
  titleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: spacing.l },
  name: { fontSize: font.title, fontWeight: "bold", color: colors.text, flexShrink: 1 },
  price: { fontSize: font.large, fontWeight: "bold", color: colors.primary },
  time: { fontSize: font.small, color: colors.muted, marginTop: spacing.s },
  text: { fontSize: font.normal, color: colors.text, marginTop: spacing.m, lineHeight: 26 },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: spacing.l,
  },
  label: { fontSize: font.normal, fontWeight: "bold", color: colors.text },
  added: { fontSize: font.normal, color: colors.success, fontWeight: "bold", textAlign: "center", marginTop: 8 },
});
