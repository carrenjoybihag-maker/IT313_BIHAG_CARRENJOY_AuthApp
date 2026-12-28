import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { signUp } from "../services/auth";
import { isSupabaseConfigured } from "../services/supabase";
import { PrimaryButton } from "../components/PrimaryButton";
import { Notice } from "../components/Notice";
import type { AuthStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, "Register">;

function friendlyError(error: unknown) {
  const message = error instanceof Error ? error.message : "Please try again.";
  if (/already registered|user already registered/i.test(message)) return "This email is already registered. Try logging in.";
  if (/network|fetch/i.test(message)) return "No internet connection. Check your connection and try again.";
  return message;
}

export function RegisterScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    setError("");
    setSuccess("");
    if (!email.trim()) return setError("Please enter your email.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirmPassword) return setError("Passwords do not match.");
    if (!isSupabaseConfigured) return setError("Supabase is not configured. Add your project URL and public key to .env.");

    setLoading(true);
    try {
      const result = await signUp(email.trim(), password);
      if (!result.session) {
        setSuccess("Account created. Check your email to confirm your account, then log in.");
      } else {
        setSuccess("Account created successfully.");
      }
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.heading}>Create account</Text>
        <Text style={styles.subheading}>Join Campus Connect</Text>
        {error ? <Notice>{error}</Notice> : null}
        {success ? <Notice success>{success}</Notice> : null}
        <Text style={styles.label}>Email</Text>
        <TextInput value={email} onChangeText={setEmail} placeholder="student@example.com" autoCapitalize="none" keyboardType="email-address" style={styles.input} />
        <Text style={styles.label}>Password</Text>
        <TextInput value={password} onChangeText={setPassword} placeholder="At least 6 characters" secureTextEntry style={styles.input} />
        <Text style={styles.label}>Confirm password</Text>
        <TextInput value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Re-enter password" secureTextEntry style={styles.input} />
        <PrimaryButton title="Create Account" onPress={handleRegister} loading={loading} disabled={loading} />
        <Text style={styles.link} onPress={() => navigation.navigate("Login")}>Already have an account? Log in</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f7f7fb", justifyContent: "center", padding: 22 },
  card: { backgroundColor: "#fff", borderRadius: 18, padding: 22, elevation: 2 },
  heading: { fontSize: 25, fontWeight: "800", color: "#24205b" },
  subheading: { color: "#777", marginTop: 4, marginBottom: 16 },
  label: { color: "#333", fontWeight: "600", marginBottom: 6, marginTop: 10 },
  input: { borderWidth: 1, borderColor: "#d6d6df", borderRadius: 9, padding: 12, color: "#222" },
  link: { color: "#24205b", textAlign: "center", marginTop: 18, fontWeight: "600" }
});
