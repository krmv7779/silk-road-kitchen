import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { BigButton } from "@/components/big-button";
import { colors, font, spacing } from "@/constants/theme";
import { total } from "@/models/types";
import { useBooking } from "@/state/booking-context";
import { formatDay } from "@/utils/dates";
import { formatUZS } from "@/utils/format";

export default function BookingConfirmedScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { myBookings } = useBooking();
  const booking = myBookings.find((b) => b.id === id);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {booking ? (
        <>
          <View style={styles.circle}>
            <Text style={styles.check}>✓</Text>
          </View>
          <Text style={styles.title}>Your table is booked!</Text>
          <Text style={styles.number}>Number: {booking.id}</Text>
          <Text style={styles.text}>
            {formatDay(booking.date)}, {booking.time} · {booking.guests} {booking.guests === 1 ? "guest" : "guests"} ·
            Table {booking.tableNumber}
          </Text>
          {booking.preOrder ? (
            <Text style={styles.text}>
              Pre-order: {booking.preOrder.items.reduce((s, i) => s + i.quantity, 0)} dishes,{" "}
              {formatUZS(total(booking.preOrder))}
            </Text>
          ) : (
            <Text style={styles.text}>No pre-order</Text>
          )}
          <Text style={styles.hint}>Show this number when you arrive.</Text>
        </>
      ) : (
        <Text style={styles.text}>Booking not found.</Text>
      )}

      <View style={{ marginTop: spacing.l }}>
        <BigButton title="My bookings" onPress={() => router.replace("/bookings")} />
        <BigButton title="Back to home" variant="outlined" onPress={() => router.replace("/")} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.m, alignItems: "stretch" },
  circle: {
    alignSelf: "center",
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: colors.success,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.l,
  },
  check: { fontSize: 60, color: "#FFFFFF", fontWeight: "bold" },
  title: { fontSize: font.title, fontWeight: "bold", textAlign: "center", marginTop: spacing.l, color: colors.text },
  number: { fontSize: font.large, fontWeight: "bold", textAlign: "center", color: colors.primary, marginTop: spacing.s },
  text: { fontSize: font.normal, textAlign: "center", color: colors.text, marginTop: spacing.s },
  hint: { fontSize: font.small, textAlign: "center", color: colors.muted, marginTop: spacing.m },
});
