import { Pressable, StyleSheet, Text } from "react-native";

import { colors, font } from "@/constants/theme";

type Props = {
  label: string;
  selected: boolean;
  disabled?: boolean;
  onPress: () => void;
};

// A small choice button for a date or a time
export function Chip({ label, selected, disabled = false, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.chip, selected && styles.selected, disabled && styles.disabled]}
    >
      <Text style={[styles.text, selected && { color: "#FFFFFF" }, disabled && { color: "#AAAAAA" }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 48,
    minWidth: 76,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    margin: 4,
  },
  selected: { backgroundColor: colors.primary },
  disabled: { borderColor: "#DDDDDD", backgroundColor: "#F3F3F3" },
  text: { fontSize: font.small, fontWeight: "600", color: colors.primary },
});
