import { StyleSheet, Text, View } from "react-native";

import { colors, font } from "@/constants/theme";

export default function MyBookingsScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Your bookings will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background },
  text: { fontSize: font.normal, color: colors.muted },
});
