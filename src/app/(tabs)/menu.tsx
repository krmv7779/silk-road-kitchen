import { useRouter } from "expo-router";
import { Pressable, SectionList, StyleSheet, Text, View } from "react-native";

import { DishPicture } from "@/components/dish-picture";
import { colors, font, spacing } from "@/constants/theme";
import { CATEGORIES, MENU } from "@/data/menu";
import { formatUZS } from "@/utils/format";

const sections = CATEGORIES.map((category) => ({
  title: category,
  data: MENU.filter((item) => item.category === category),
}));

export default function MenuScreen() {
  const router = useRouter();

  return (
    <SectionList
      style={styles.screen}
      contentContainerStyle={{ padding: spacing.m }}
      sections={sections}
      keyExtractor={(item) => item.id}
      renderSectionHeader={({ section }) => <Text style={styles.category}>{section.title}</Text>}
      renderItem={({ item }) => (
        <Pressable style={styles.row} onPress={() => router.push(`/dish/${item.id}`)}>
          <DishPicture emoji={item.emoji} size={64} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{formatUZS(item.price)}</Text>
          </View>
        </Pressable>
      )}
    />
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
});
