import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { BigButton } from "@/components/big-button";
import { Chip } from "@/components/chip";
import { colors, font, spacing } from "@/constants/theme";
import { Table } from "@/models/types";
import { findFreeTable, suggestOtherTimes } from "@/services/booking-service";
import { useBooking } from "@/state/booking-context";
import { dayLabel, formatDay, isAtLeastTwoHoursAhead, nextDays, TIMES } from "@/utils/dates";

type Result = { kind: "free"; table: Table } | { kind: "none"; suggestions: string[] } | null;

export default function BookTableScreen() {
  const router = useRouter();
  const { allBookings, draft, setDraft } = useBooking();
  const now = new Date();
  const days = nextDays(now);

  const [date, setDate] = useState(days[0]);
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result>(null);

  // After a booking is confirmed the draft is cleared, so the old green box must go too
  const showFree = result?.kind === "free" && draft !== null;

  const canChoose = (d: string, t: string) => isAtLeastTwoHoursAhead(d, t, now);

  // Any change of the form hides the old result
  function changed<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setResult(null);
      setError("");
    };
  }

  // Message 1 of the sequence diagram: chooseSlot(date, time, guests)
  function check(chosenTime: string | null = time) {
    if (!chosenTime) return setError("Please choose a time.");
    if (name.trim() === "") return setError("Please write your name.");
    if (phone.replace(/\D/g, "").length < 9) return setError("Please write your phone number (at least 9 digits).");
    setError("");

    const table = findFreeTable(date, chosenTime, guests, allBookings);
    if (table) {
      setResult({ kind: "free", table });
      setDraft({
        date,
        time: chosenTime,
        guests,
        customer: { name: name.trim(), phone: phone.trim() },
        tableNumber: table.number,
      });
    } else {
      const suggestions = suggestOtherTimes(date, chosenTime, guests, allBookings, (t) => canChoose(date, t));
      setResult({ kind: "none", suggestions });
      setDraft(null);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {days.map((d) => (
          <Chip key={d} label={dayLabel(d, now)} selected={d === date} onPress={() => changed(setDate)(d)} />
        ))}
      </ScrollView>

      <Text style={styles.label}>Time</Text>
      <View style={styles.wrap}>
        {TIMES.map((t) => (
          <Chip
            key={t}
            label={t}
            selected={t === time}
            disabled={!canChoose(date, t)}
            onPress={() => changed(setTime)(t)}
          />
        ))}
      </View>
      <Text style={styles.hint}>Bookings are possible at least 2 hours ahead.</Text>

      <Text style={styles.label}>Guests</Text>
      <View style={styles.counter}>
        <Pressable style={styles.round} onPress={() => changed(setGuests)(Math.max(1, guests - 1))}>
          <Text style={styles.roundText}>−</Text>
        </Pressable>
        <Text style={styles.count}>{guests}</Text>
        <Pressable style={styles.round} onPress={() => changed(setGuests)(Math.min(10, guests + 1))}>
          <Text style={styles.roundText}>+</Text>
        </Pressable>
      </View>

      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={changed(setName)} placeholder="Your name"
        placeholderTextColor="#999999"
      />
      <Text style={styles.label}>Phone</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={changed(setPhone)}
        placeholder="+998 90 123 45 67"
        placeholderTextColor="#999999"
        keyboardType="phone-pad"
      />

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      {showFree && result?.kind === "free" && time && (
        <View style={[styles.box, styles.freeBox]}>
          <Text style={styles.boxTitle}>✅ Table {result.table.number} is free</Text>
          <Text style={styles.boxText}>
            {formatDay(date)}, {time}, {guests} {guests === 1 ? "guest" : "guests"} ({result.table.seats} seats)
          </Text>
        </View>
      )}
      {showFree && <BigButton title="Continue to pre-order" onPress={() => router.push("/pre-order")} />}

      {result?.kind === "none" && (
        <View style={[styles.box, styles.noneBox]}>
          <Text style={styles.boxTitle}>No free table at {time}</Text>
          {result.suggestions.length > 0 ? (
            <>
              <Text style={styles.boxText}>These times are free on {formatDay(date)}:</Text>
              <View style={styles.wrap}>
                {result.suggestions.map((t) => (
                  <Chip
                    key={t}
                    label={t}
                    selected={false}
                    onPress={() => {
                      setTime(t);
                      check(t);
                    }}
                  />
                ))}
              </View>
            </>
          ) : (
            <Text style={styles.boxText}>Please choose another day.</Text>
          )}
        </View>
      )}

      {!showFree && <BigButton title="Check & continue" onPress={() => check()} />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.m, paddingBottom: 40 },
  label: { fontSize: font.normal, fontWeight: "bold", color: colors.text, marginTop: spacing.m, marginBottom: 4 },
  hint: { fontSize: 14, color: colors.muted, marginLeft: 4 },
  wrap: { flexDirection: "row", flexWrap: "wrap" },
  counter: { flexDirection: "row", alignItems: "center" },
  round: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.card,
  },
  roundText: { fontSize: 28, color: colors.primary, fontWeight: "bold" },
  count: { fontSize: font.title, fontWeight: "bold", width: 70, textAlign: "center" },
  input: {
    minHeight: 52,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    fontSize: font.normal,
  },
  error: { color: colors.danger, fontSize: font.normal, marginTop: spacing.m },
  box: { borderRadius: 14, padding: spacing.m, marginTop: spacing.m, borderWidth: 2 },
  freeBox: { backgroundColor: "#EAF6EC", borderColor: colors.success },
  noneBox: { backgroundColor: "#FDECEA", borderColor: colors.danger },
  boxTitle: { fontSize: font.large, fontWeight: "bold", color: colors.text },
  boxText: { fontSize: font.normal, color: colors.text, marginTop: 6 },
});
