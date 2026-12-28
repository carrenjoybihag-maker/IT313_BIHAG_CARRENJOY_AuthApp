import React, { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../context/AuthContext";
import { useSavedEvents } from "../hooks/useSavedEvents";
import { PrimaryButton } from "../components/PrimaryButton";
import { Notice } from "../components/Notice";

export function ProfileScreen() {
  const { session, signOut } = useAuth();
  const savedQuery = useSavedEvents(session?.user.id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    setError("");
    setLoading(true);
    try {
      await signOut();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not log out.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.page}>
      <View style={styles.avatar}><Text style={styles.avatarText}>CC</Text></View>
      <Text style={styles.heading}>Your Profile</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.email}>{session?.user.email ?? "No email found"}</Text>
        <View style={styles.separator} />
        <Text style={styles.label}>Saved events</Text>
        {savedQuery.isLoading ? <ActivityIndicator color="#24205b" /> : <Text style={styles.count}>{savedQuery.data?.length ?? 0}</Text>}
        <Notice success>Signed in. Your session is restored when you reopen the app.</Notice>
        {error ? <Notice>{error}</Notice> : null}
        <PrimaryButton title="Log Out" onPress={handleSignOut} loading={loading} disabled={loading} secondary />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f7f7fb", alignItems: "center", padding: 22 },
  avatar: { width: 82, height: 82, borderRadius: 41, backgroundColor: "#24205b", alignItems: "center", justifyContent: "center", marginTop: 24 },
  avatarText: { color: "#ffbf24", fontSize: 24, fontWeight: "900" },
  heading: { fontSize: 22, color: "#24205b", fontWeight: "800", marginTop: 12, marginBottom: 20 },
  card: { width: "100%", backgroundColor: "#fff", padding: 18, borderRadius: 14, elevation: 1 },
  label: { color: "#777", fontSize: 12, fontWeight: "700", textTransform: "uppercase" },
  email: { color: "#222", fontSize: 16, marginTop: 7 },
  separator: { height: 1, backgroundColor: "#eee", marginVertical: 16 },
  count: { color: "#24205b", fontWeight: "800", fontSize: 22, marginTop: 5 }
});
