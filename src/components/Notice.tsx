import React from "react";
import { StyleSheet, Text, View } from "react-native";

export function Notice({ children, success = false }: React.PropsWithChildren<{ success?: boolean }>) {
  return (
    <View style={[styles.box, success ? styles.success : styles.error]}>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 8, padding: 11, marginBottom: 12 },
  error: { backgroundColor: "#fde8e8" },
  success: { backgroundColor: "#e5f6e9" },
  text: { color: "#333", fontSize: 13 }
});
