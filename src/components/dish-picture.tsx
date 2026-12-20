import { StyleSheet, Text, View } from "react-native";

type Props = {
  emoji: string;
  size: number;
};

// Until the restaurant sends real photos, every dish is an emoji on a coloured tile.
export function DishPicture({ emoji, size }: Props) {
  return (
    <View style={[styles.tile, { width: size, height: size, borderRadius: size / 6 }]}>
      <Text style={{ fontSize: size * 0.55 }}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    backgroundColor: "#FCE9C8",
    alignItems: "center",
    justifyContent: "center",
  },
});
