import { useRouter } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

import { BigButton } from "@/components/big-button";
import { colors, font, spacing } from "@/constants/theme";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Image source={require("@/assets/images/restaurant.png")} style={styles.picture} resizeMode="cover" />
      <Text style={styles.name}>Silk Road Kitchen</Text>
      <Text style={styles.hours}>Open daily 11:00–23:00</Text>
      <Text style={styles.about}>
        Family restaurant in Tashkent. Book a table and pre-order your plov — it will be ready when you
        arrive.
      </Text>
      <View style={styles.buttons}>
        <BigButton title="Book a table" onPress={() => router.push("/book")} />
        <BigButton title="View menu" variant="outlined" onPress={() => router.push("/menu")} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.m },
  picture: { width: "100%", height: 190, borderRadius: 16 },
  name: { fontSize: font.title, fontWeight: "bold", color: colors.primary, marginTop: spacing.m, textAlign: "center" },
  hours: { fontSize: font.normal, color: colors.text, marginTop: spacing.s, textAlign: "center" },
  about: { fontSize: font.small, color: colors.muted, marginTop: spacing.s, textAlign: "center", lineHeight: 22 },
  buttons: { marginTop: spacing.l },
});
