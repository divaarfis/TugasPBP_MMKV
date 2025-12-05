// app/home.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebaseconfig";
import { getUser, clearUser } from "../storage";

export default function HomeScreen() {
  const router = useRouter();
  const [user, setUser] = useState(null);        // data auth (uid, email)
  const [mahasiswa, setMahasiswa] = useState(null); // data dari Firestore
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // 1. ambil user dari AsyncStorage
        const savedUser = await getUser();
        if (!savedUser) {
          router.replace("/login");
          return;
        }
        setUser(savedUser);

        // 2. ambil data mahasiswa dari Firestore (collection: mahasiswa, docId = uid)
        const docRef = doc(db, "mahasiswa", savedUser.uid);
        const snap = await getDoc(docRef);

        if (snap.exists()) {
          // field di Firestore: Nama, NIM, Jurusan (pakai huruf besar)
          setMahasiswa(snap.data());
        } else {
          console.log("Data mahasiswa tidak ditemukan untuk uid ini");
        }
      } catch (err) {
        console.log("Error load data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.log(e);
    }

    await clearUser();
    router.replace("/login");
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#EC4899" size="large" />
        <Text style={styles.loadingText}>Memuat data kamu...</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {/* Background dekor */}
      <View style={styles.topBackground} />
      <View style={styles.circleTopRight} />
      <View style={styles.circleBottomLeft} />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.appName}>Student Dashboard</Text>
        <Text style={styles.appSubtitle}>
          Selamat datang kembali 👋
        </Text>
      </View>

      {/* BODY */}
      <View style={styles.container}>
        {/* KARTU PROFIL MAHASISWA */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Profil Mahasiswa</Text>
          <Text style={styles.cardEmail}>
            {user?.email || "-"}
          </Text>

          {mahasiswa ? (
            <View style={styles.infoBox}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Nama</Text>
                <Text style={styles.infoValue}>
                  {mahasiswa.Nama || "-"}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>NIM</Text>
                <Text style={styles.infoValue}>
                  {mahasiswa.NIM || "-"}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Jurusan</Text>
                <Text style={styles.infoValue}>
                  {mahasiswa.Jurusan || "-"}
                </Text>
              </View>
            </View>
          ) : (
            <Text style={styles.cardSubtitle}>
              Data mahasiswa belum tersedia di Firestore untuk akun ini.
            </Text>
          )}

          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeLabel}>Status</Text>
              <Text style={styles.badgeValue}>Online</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeLabel}>Role</Text>
              <Text style={styles.badgeValue}>Mahasiswa</Text>
            </View>
          </View>
        </View>

        {/* KARTU AKSI CEPAT */}
        <View style={styles.actionsCard}>
          <Text style={styles.actionsTitle}>Aksi Cepat</Text>
          <Text style={styles.actionsSubtitle}>
            Kamu bisa lanjut ke menu chat atau fitur lain.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={() => {
              // contoh: router.push("/chat");
            }}
          >
            <Text style={styles.primaryButtonText}>Buka Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.logoutButton}
            activeOpacity={0.85}
            onPress={handleLogout}
          >
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// ====== STYLES ======
const PRIMARY = "#EC4899";
const PRIMARY_SOFT = "#F472B6";
const DARK_BG = "#020617";
const CARD_BG = "rgba(15, 23, 42, 0.96)";
const BORDER = "#4C1D95";

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: DARK_BG,
  },
  topBackground: {
    position: "absolute",
    top: -160,
    left: -80,
    right: -80,
    height: 260,
    borderBottomLeftRadius: 180,
    borderBottomRightRadius: 180,
    backgroundColor: PRIMARY,
    opacity: 0.9,
  },
  circleTopRight: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 999,
    backgroundColor: PRIMARY_SOFT,
    opacity: 0.2,
    top: 40,
    right: -20,
  },
  circleBottomLeft: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: "#FB7185",
    opacity: 0.18,
    bottom: 40,
    left: -30,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  appName: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FDF2F8",
  },
  appSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#FCE7F3",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 10,
    marginBottom: 18,
  },
  cardTitle: {
    fontSize: 16,
    color: "#F9A8D4",
    marginBottom: 4,
    fontWeight: "700",
  },
  cardEmail: {
    fontSize: 14,
    color: "#E5E7EB",
    marginBottom: 12,
  },
  cardSubtitle: {
    fontSize: 13,
    color: "#E5E7EB",
    marginBottom: 12,
  },
  infoBox: {
    marginBottom: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.35)",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  infoLabel: {
    fontSize: 13,
    color: "#F9A8D4",
  },
  infoValue: {
    fontSize: 13,
    color: "#F9FAFB",
    fontWeight: "500",
  },
  badgeRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  badge: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.9)",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.4)",
  },
  badgeLabel: {
    fontSize: 11,
    color: "#F9A8D4",
    marginBottom: 2,
  },
  badgeValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FDF2F8",
  },
  actionsCard: {
    marginTop: 8,
    backgroundColor: "rgba(15, 23, 42, 0.95)",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(248, 250, 252, 0.06)",
  },
  actionsTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FDF2F8",
    marginBottom: 4,
  },
  actionsSubtitle: {
    fontSize: 13,
    color: "#E5E7EB",
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: PRIMARY,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    shadowColor: "#EC4899",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 8,
  },
  primaryButtonText: {
    color: "#FDF2F8",
    fontWeight: "700",
    fontSize: 15,
  },
  logoutButton: {
    borderWidth: 1,
    borderColor: "#F9A8D4",
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutButtonText: {
    color: "#F9A8D4",
    fontWeight: "600",
    fontSize: 14,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: DARK_BG,
  },
  loadingText: {
    marginTop: 8,
    color: "#FDF2F8",
    fontSize: 13,
  },
});
