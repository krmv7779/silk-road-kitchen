import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { BigButton } from "@/components/big-button";
import { BookingCard } from "@/components/booking-card";
import { colors, font, spacing } from "@/constants/theme";
import { useBooking } from "@/state/booking-context";

export default function MyBookingsScreen() {
  const router = useRouter();
  const { myBookings, cancelBooking } = useBooking();

  if (myBookings.length === 0) {
    return (
      <View style={[styles.screen, styles.empty]}>
        <Text style={styles.emoji}>📅</Text>
        <Text style={styles.emptyText}>You have no bookings yet</Text>
        <View style={{ alignSelf: "stretch" }}>
          <BigButton title="Book a table" onPress={() => router.push("/book")} />
        </View>
      </View>
    );
  }

  // myBookings is already newest first
  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: spacing.m }}>
      {myBookings.map((booking) => (
        <BookingCard key={booking.id} booking={booking} onCancel={() => cancelBooking(booking.id)} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  empty: { alignItems: "center", justifyContent: "center", padding: spacing.l },
  emoji: { fontSize: 64 },
  emptyText: { fontSize: font.large, color: colors.text, marginVertical: spacing.m, textAlign: "center" },
});
