import { Pressable, StyleSheet, Text } from "react-native";

import { BUTTON_HEIGHT, colors, font } from "@/constants/theme";

type Props = {
  title: string;
  onPress: () => void;
  variant?: "filled" | "outlined";
  disabled?: boolean;
};

export function BigButton({ title, onPress, variant = "filled", disabled = false }: Props) {
  const filled = variant === "filled";
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        filled ? styles.filled : styles.outlined,
        pressed && { opacity: 0.7 },
        disabled && { opacity: 0.4 },
      ]}
    >
      <Text style={[styles.text, { color: filled ? "#FFFFFF" : colors.primary }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: BUTTON_HEIGHT,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    marginVertical: 6,
  },
  filled: {
    backgroundColor: colors.primary,
  },
  outlined: {
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  text: {
    fontSize: font.normal,
    fontWeight: "bold",
  },
});
