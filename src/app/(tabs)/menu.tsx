import { StyleSheet, Text, View } from "react-native";

import { colors, font } from "@/constants/theme";

export default function MenuScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>The menu is coming in Phase 2.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background },
  text: { fontSize: font.normal, color: colors.muted },
});
