import React from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../context/AuthContext";
import { EVENTS } from "../data/events";
import { useSavedEvents, useToggleSaved } from "../hooks/useSavedEvents";
import { PrimaryButton } from "../components/PrimaryButton";
import { Notice } from "../components/Notice";

export function EventsScreen() {
  const { session } = useAuth();
  const userId = session?.user.id;
  const savedQuery = useSavedEvents(userId);
  const toggle = useToggleSaved(userId ?? "");

  if (savedQuery.isLoading) return <View style={styles.center}><ActivityIndicator size="large" color="#24205b" /></View>;

  return (
    <FlatList
      style={styles.page}
      contentContainerStyle={styles.content}
      data={EVENTS}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={<Text style={styles.intro}>Discover campus activities and save the events you want to attend.</Text>}
      ListEmptyComponent={null}
      renderItem={({ item }) => {
        const isSaved = (savedQuery.data ?? []).some((row) => row.event_id === item.id);
        return (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>{item.date} · {item.location}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <PrimaryButton
              title={isSaved ? "Saved — Tap to remove" : "Save Event"}
              onPress={() => toggle.mutate({ eventId: item.id, isSaved })}
              loading={toggle.isPending}
              disabled={toggle.isPending}
              secondary={isSaved}
            />
          </View>
        );
      }}
      ListFooterComponent={
        <>
          {savedQuery.isError ? <Notice>{savedQuery.error.message}</Notice> : null}
          {toggle.isError ? <Notice>{toggle.error.message}</Notice> : null}
        </>
      }
    />
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f7f7fb" },
  content: { padding: 16, gap: 12 },
  intro: { color: "#666", marginBottom: 4, lineHeight: 21 },
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 13, elevation: 1 },
  title: { color: "#24205b", fontSize: 17, fontWeight: "800" },
  meta: { color: "#b07a00", marginTop: 6, fontSize: 12, fontWeight: "600" },
  description: { color: "#555", marginTop: 9, lineHeight: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" }
});
