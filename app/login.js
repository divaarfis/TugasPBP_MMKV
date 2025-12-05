// app/login.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "../firebaseconfig";
import { saveUser } from "../storage";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Email dan password tidak boleh kosong");
      return;
    }

    try {
      setLoading(true);
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = userCredential.user;

      await saveUser({
        uid: user.uid,
        email: user.email,
      });

      router.replace("/home");
    } catch (error) {
      console.log(error);
      Alert.alert("Login gagal", error.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      {/* Layer background atas (pink) */}
      <View style={styles.topBackground} />
      {/* Lingkaran dekor atas kanan */}
      <View style={styles.circleTopRight} />
      {/* Lingkaran dekor kiri bawah */}
      <View style={styles.circleBottomLeft} />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.headerWrapper}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Welcome Back</Text>
          </View>

          <Text style={styles.appName}>Pink Dashboard</Text>
          <Text style={styles.appSubtitle}>
            Silakan login untuk mengakses dashboard kamu yang penuh warna.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Masuk</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="contoh@email.com"
              placeholderTextColor="#F9A8D4"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#F9A8D4"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            activeOpacity={0.8}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FDF2F8" />
            ) : (
              <Text style={styles.buttonText}>Masuk</Text>
            )}
          </TouchableOpacity>

          <View style={styles.footerTextWrapper}>
            <Text style={styles.footerText}>
              Belum punya akun?{" "}
              <Text style={styles.footerTextHighlight}>Hubungi admin</Text>
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

// Palet warna pink
const PRIMARY = "#EC4899"; // pink utama
const PRIMARY_SOFT = "#F472B6"; // pink lembut
const DARK_BG = "#020617"; // background utama
const CARD_BG = "#020617"; // kartu gelap
const BORDER = "#4C1D95"; // ungu ke-pink-an

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: DARK_BG,
  },
  topBackground: {
    position: "absolute",
    top: -140,
    left: -80,
    right: -80,
    height: 260,
    borderBottomLeftRadius: 160,
    borderBottomRightRadius: 160,
    backgroundColor: PRIMARY,
    opacity: 0.9,
  },
  circleTopRight: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 999,
    backgroundColor: PRIMARY_SOFT,
    opacity: 0.25,
    top: 40,
    right: -30,
  },
  circleBottomLeft: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: "#FB7185",
    opacity: 0.18,
    bottom: 40,
    left: -20,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  headerWrapper: {
    marginBottom: 24,
    alignItems: "center",
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(248, 250, 252, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(251, 207, 232, 0.7)",
    marginBottom: 8,
  },
  badgeText: {
    fontSize: 11,
    color: "#FDF2F8",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  appName: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FDF2F8",
    textAlign: "center",
    letterSpacing: 1,
  },
  appSubtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#FCE7F3",
    textAlign: "center",
  },
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
    color: "#FDF2F8",
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    color: "#F9A8D4",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#FB7185",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#FDF2F8",
    fontSize: 14,
    backgroundColor: "rgba(15, 23, 42, 0.9)",
  },
  button: {
    backgroundColor: PRIMARY,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: "#EC4899",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#FDF2F8",
    fontWeight: "700",
    fontSize: 15,
  },
  footerTextWrapper: {
    marginTop: 16,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#E5E7EB",
  },
  footerTextHighlight: {
    color: "#F9A8D4",
    fontWeight: "600",
  },
});
