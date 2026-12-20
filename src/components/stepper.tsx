import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "@/constants/theme";

type Props = {
  value: number;
  onMinus: () => void;
  onPlus: () => void;
  size?: number;
};

// "−  2  +" for a quantity
export function Stepper({ value, onMinus, onPlus, size = 48 }: Props) {
  const round = { width: size, height: size, borderRadius: size / 2 };
  return (
    <View style={styles.row}>
      <Pressable accessibilityLabel="Less" style={[styles.button, round]} onPress={onMinus}>
        <Text style={[styles.sign, { fontSize: size * 0.5 }]}>−</Text>
      </Pressable>
      <Text style={[styles.value, { fontSize: size * 0.45, width: size * 1.1 }]}>{value}</Text>
      <Pressable accessibilityLabel="More" style={[styles.button, round]} onPress={onPlus}>
        <Text style={[styles.sign, { fontSize: size * 0.5 }]}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  button: {
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  sign: { color: colors.primary, fontWeight: "bold" },
  value: { fontWeight: "bold", textAlign: "center", color: colors.text },
});
