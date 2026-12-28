import React, { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { signIn } from "../services/auth";
import { isSupabaseConfigured } from "../services/supabase";
import { PrimaryButton } from "../components/PrimaryButton";
import { Notice } from "../components/Notice";
import type { AuthStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

function friendlyError(error: unknown) {
  const message = error instanceof Error ? error.message : "Please try again.";
  if (/invalid login credentials/i.test(message)) return "Wrong email or password. Please try again.";
  if (/network|fetch/i.test(message)) return "No internet connection. Check your connection and try again.";
  return message;
}

export function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError("");
    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }
    if (!isSupabaseConfigured) {
      setError("Supabase is not configured. Copy .env.example to .env and add your project URL and public key.");
      return;
    }
    setLoading(true);
    try {
      await signIn(email.trim(), password);
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.logo}>CC</Text>
        <Text style={styles.heading}>Welcome back</Text>
        <Text style={styles.subheading}>Log in to Campus Connect</Text>
        {error ? <Notice>{error}</Notice> : null}
        <Text style={styles.label}>Email</Text>
        <TextInput value={email} onChangeText={setEmail} placeholder="student@example.com" autoCapitalize="none" keyboardType="email-address" style={styles.input} />
        <Text style={styles.label}>Password</Text>
        <TextInput value={password} onChangeText={setPassword} placeholder="Enter password" secureTextEntry style={styles.input} />
        <PrimaryButton title="Log In" onPress={handleLogin} loading={loading} disabled={loading} />
        <Text style={styles.link} onPress={() => navigation.navigate("Register")}>No account? Register</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f7f7fb", justifyContent: "center", padding: 22 },
  card: { backgroundColor: "#fff", borderRadius: 18, padding: 22, elevation: 2 },
  logo: { alignSelf: "center", overflow: "hidden", borderRadius: 40, backgroundColor: "#24205b", color: "#ffbf24", padding: 18, fontWeight: "900", fontSize: 22, marginBottom: 18 },
  heading: { fontSize: 25, fontWeight: "800", color: "#24205b" },
  subheading: { color: "#777", marginTop: 4, marginBottom: 20 },
  label: { color: "#333", fontWeight: "600", marginBottom: 6, marginTop: 10 },
  input: { borderWidth: 1, borderColor: "#d6d6df", borderRadius: 9, padding: 12, color: "#222" },
  link: { color: "#24205b", textAlign: "center", marginTop: 18, fontWeight: "600" }
});
