import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  secondary?: boolean;
};

export function PrimaryButton({ title, onPress, loading, disabled, secondary }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        (disabled || loading) && styles.disabled,
        pressed && styles.pressed
      ]}
    >
      {loading ? (
        <ActivityIndicator color={secondary ? "#24205b" : "#fff"} />
      ) : (
        <Text style={[styles.text, secondary && styles.secondaryText]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 10,
    backgroundColor: "#24205b",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    marginTop: 12
  },
  secondary: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#24205b" },
  text: { color: "#fff", fontWeight: "700", fontSize: 15 },
  secondaryText: { color: "#24205b" },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.8 }
});
