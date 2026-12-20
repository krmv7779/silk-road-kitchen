import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, font, spacing } from "@/constants/theme";
import { Booking, BookingStatus, subtotal, total } from "@/models/types";
import { formatDay } from "@/utils/dates";
import { formatUZS } from "@/utils/format";

const STATUS: Record<BookingStatus, { label: string; color: string }> = {
  requested: { label: "Requested", color: colors.primary },
  confirmed: { label: "Confirmed", color: colors.success },
  cancelled: { label: "Cancelled", color: "#888888" },
};

type Props = {
  booking: Booking;
  onCancel: () => void;
};

export function BookingCard({ booking, onCancel }: Props) {
  const [asking, setAsking] = useState(false);
  const status = STATUS[booking.status];
  const cancelled = booking.status === "cancelled";

  return (
    <View style={[styles.card, cancelled && { opacity: 0.55 }]}>
      <View style={styles.top}>
        <Text style={styles.date}>
          {formatDay(booking.date)}, {booking.time}
        </Text>
        <View style={[styles.badge, { backgroundColor: status.color }]}>
          <Text style={styles.badgeText}>{status.label}</Text>
        </View>
      </View>
      <Text style={styles.line}>
        {booking.guests} {booking.guests === 1 ? "guest" : "guests"} · Table {booking.tableNumber} · {booking.id}
      </Text>

      {booking.preOrder ? (
        <View style={styles.preOrder}>
          {booking.preOrder.items.map((item) => (
            <View key={item.menuItem.id} style={styles.itemRow}>
              <Text style={styles.item}>
                {item.quantity} × {item.menuItem.name}
              </Text>
              <Text style={styles.item}>{formatUZS(subtotal(item))}</Text>
            </View>
          ))}
          <View style={styles.itemRow}>
            <Text style={styles.total}>Pre-order total</Text>
            <Text style={styles.total}>{formatUZS(total(booking.preOrder))}</Text>
          </View>
        </View>
      ) : (
        <Text style={styles.line}>No pre-order</Text>
      )}

      {booking.status === "confirmed" && !asking && (
        <Pressable style={styles.cancelButton} onPress={() => setAsking(true)}>
          <Text style={styles.cancelText}>Cancel booking</Text>
        </Pressable>
      )}

      {asking && (
        <View style={styles.ask}>
          <Text style={styles.askText}>Cancel this booking?</Text>
          <View style={styles.askRow}>
            <Pressable
              style={[styles.askButton, { backgroundColor: colors.danger }]}
              onPress={() => {
                setAsking(false);
                onCancel();
              }}
            >
              <Text style={[styles.askButtonText, { color: "#FFFFFF" }]}>Yes, cancel</Text>
            </Pressable>
            <Pressable style={[styles.askButton, styles.noButton]} onPress={() => setAsking(false)}>
              <Text style={styles.askButtonText}>No</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.m,
    marginBottom: spacing.m,
  },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  date: { fontSize: font.large, fontWeight: "bold", color: colors.text, flexShrink: 1 },
  badge: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, marginLeft: 8 },
  badgeText: { color: "#FFFFFF", fontSize: 15, fontWeight: "bold" },
  line: { fontSize: font.small, color: colors.muted, marginTop: 6 },
  preOrder: { marginTop: spacing.s, borderTopWidth: 1, borderColor: colors.border, paddingTop: spacing.s },
  itemRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 4 },
  item: { fontSize: font.small, color: colors.text },
  total: { fontSize: font.small, fontWeight: "bold", color: colors.primary },
  cancelButton: {
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.danger,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.m,
  },
  cancelText: { color: colors.danger, fontSize: font.normal, fontWeight: "bold" },
  ask: { marginTop: spacing.m, backgroundColor: "#FDECEA", borderRadius: 12, padding: spacing.m },
  askText: { fontSize: font.normal, fontWeight: "bold", color: colors.text },
  askRow: { flexDirection: "row", marginTop: spacing.s, gap: 10 },
  askButton: { flex: 1, minHeight: 52, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  noButton: { backgroundColor: colors.card, borderWidth: 2, borderColor: colors.primary },
  askButtonText: { fontSize: font.normal, fontWeight: "bold", color: colors.primary },
});
