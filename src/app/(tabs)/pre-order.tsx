import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { BigButton } from "@/components/big-button";
import { DishPicture } from "@/components/dish-picture";
import { Stepper } from "@/components/stepper";
import { colors, font, spacing } from "@/constants/theme";
import { cookingStartTime, subtotal, total } from "@/models/types";
import { useBooking } from "@/state/booking-context";
import { formatDay } from "@/utils/dates";
import { formatUZS } from "@/utils/format";

export default function PreOrderScreen() {
  const router = useRouter();
  const { draft, cart, changeQuantity, confirmBooking } = useBooking();
  const [error, setError] = useState("");

  const preOrder = { items: cart };

  function onConfirm() {
    const result = confirmBooking();
    if ("error" in result) {
      setError(result.error);
    } else {
      router.replace({ pathname: "/confirmed", params: { id: result.booking.id } });
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {draft ? (
        <View style={styles.slot}>
          <Text style={styles.slotText}>
            {formatDay(draft.date)} · {draft.time} · {draft.guests} {draft.guests === 1 ? "guest" : "guests"} · Table{" "}
            {draft.tableNumber}
          </Text>
          <Text style={styles.slotName}>
            {draft.customer.name}, {draft.customer.phone}
          </Text>
        </View>
      ) : (
        <View style={styles.slot}>
          <Text style={styles.slotText}>Choose a time first</Text>
          <BigButton title="Book a table" onPress={() => router.push("/book")} />
        </View>
      )}

      <Text style={styles.heading}>Your dishes</Text>
      {cart.length === 0 && <Text style={styles.empty}>No dishes yet. Add dishes so they are ready when you arrive.</Text>}
      {cart.map((item) => (
        <View key={item.menuItem.id} style={styles.row}>
          <DishPicture emoji={item.menuItem.emoji} size={52} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.menuItem.name}</Text>
            <Text style={styles.sub}>{formatUZS(subtotal(item))}</Text>
          </View>
          <Stepper
            size={40}
            value={item.quantity}
            onMinus={() => changeQuantity(item.menuItem.id, -1)}
            onPlus={() => changeQuantity(item.menuItem.id, 1)}
          />
        </View>
      ))}

      <BigButton title="+ Add dishes" variant="outlined" onPress={() => router.push("/menu")} />

      {cart.length > 0 && (
        <View style={styles.totalBox}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatUZS(total(preOrder))}</Text>
          </View>
          {draft && (
            <Text style={styles.kitchen}>
              Kitchen starts cooking at {cookingStartTime(preOrder, draft.time)}, so your food is ready at {draft.time}.
            </Text>
          )}
          <Text style={styles.kitchen}>You pay at the restaurant.</Text>
        </View>
      )}

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      {draft && (
        <BigButton title={cart.length > 0 ? "Confirm booking" : "Confirm without pre-order"} onPress={onConfirm} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.m, paddingBottom: 40 },
  slot: { backgroundColor: "#EEF3F8", borderRadius: 14, padding: spacing.m },
  slotText: { fontSize: font.normal, fontWeight: "bold", color: colors.primary },
  slotName: { fontSize: font.small, color: colors.muted, marginTop: 4 },
  heading: { fontSize: font.large, fontWeight: "bold", color: colors.text, marginTop: spacing.l, marginBottom: spacing.s },
  empty: { fontSize: font.small, color: colors.muted, marginBottom: spacing.s },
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
  info: { flex: 1, marginLeft: 10 },
  name: { fontSize: font.normal, fontWeight: "bold", color: colors.text },
  sub: { fontSize: font.small, color: colors.muted, marginTop: 2 },
  totalBox: { borderTopWidth: 2, borderColor: colors.text, marginTop: spacing.m, paddingTop: spacing.m },
  totalRow: { flexDirection: "row", justifyContent: "space-between" },
  totalLabel: { fontSize: font.large, fontWeight: "bold", color: colors.text },
  totalValue: { fontSize: font.large, fontWeight: "bold", color: colors.primary },
  kitchen: { fontSize: font.small, color: colors.muted, marginTop: 6 },
  error: { color: colors.danger, fontSize: font.normal, marginVertical: spacing.s },
});
