import React from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../context/AuthContext";
import { EVENTS } from "../data/events";
import { useSavedEvents } from "../hooks/useSavedEvents";
import { Notice } from "../components/Notice";

export function SavedScreen() {
  const { session } = useAuth();
  const query = useSavedEvents(session?.user.id);

  if (query.isLoading) return <View style={styles.center}><ActivityIndicator size="large" color="#24205b" /></View>;
  if (query.isError) return <View style={styles.page}><Notice>{query.error.message}</Notice></View>;

  const savedEvents = EVENTS.filter((event) => (query.data ?? []).some((row) => row.event_id === event.id));

  return (
    <FlatList
      style={styles.page}
      contentContainerStyle={styles.content}
      data={savedEvents}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No saved events yet</Text>
          <Text style={styles.emptyText}>Go to the Events tab and save an event to see it here.</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.meta}>{item.date} · {item.location}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f7f7fb" },
  content: { padding: 16, gap: 12, flexGrow: 1 },
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 13, elevation: 1 },
  title: { color: "#24205b", fontSize: 17, fontWeight: "800" },
  meta: { color: "#b07a00", marginTop: 6, fontSize: 12, fontWeight: "600" },
  description: { color: "#555", marginTop: 9, lineHeight: 20 },
  empty: { flex: 1, justifyContent: "center", alignItems: "center", padding: 30 },
  emptyTitle: { fontSize: 19, color: "#24205b", fontWeight: "800" },
  emptyText: { textAlign: "center", color: "#666", marginTop: 8, lineHeight: 21 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" }
});
