// app/index.js
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

const PRIMARY = '#EC4899';
const PRIMARY_SOFT = '#F472B6';
const DARK_BG = '#020617';
const CARD_BG = 'rgba(15, 23, 42, 0.95)';
const BORDER = '#4C1D95';

export default function Index() {
  return (
    <View style={styles.root}>
      {/* Background dekor */}
      <View style={styles.topBackground} />
      <View style={styles.circleTopRight} />
      <View style={styles.circleBottomLeft} />

      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.appName}>Pink Dashboard</Text>
          <Text style={styles.appSubtitle}>Mulai perjalananmu dengan tampilan nyaman ✨</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Selamat Datang</Text>
          <Text style={styles.description}>
            Aplikasi ini menggunakan Firebase untuk autentikasi, database, dan storage.
            Silakan masuk untuk melanjutkan.
          </Text>

          <Link href="/login" asChild>
            <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85}>
              <Text style={styles.primaryButtonText}>Masuk</Text>
            </TouchableOpacity>
          </Link>

          <View style={styles.helperRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeLabel}>Status</Text>
              <Text style={styles.badgeValue}>Ready</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeLabel}>Theme</Text>
              <Text style={styles.badgeValue}>Dark</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: DARK_BG,
  },
  topBackground: {
    position: 'absolute',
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
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 999,
    backgroundColor: PRIMARY_SOFT,
    opacity: 0.2,
    top: 40,
    right: -20,
  },
  circleBottomLeft: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: '#FB7185',
    opacity: 0.18,
    bottom: 40,
    left: -30,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    paddingTop: 80,
    paddingHorizontal: 6,
    paddingBottom: 16,
    alignItems: 'center',
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FDF2F8',
  },
  appSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#FCE7F3',
  },
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    color: '#FDF2F8',
  },
  description: {
    fontSize: 13,
    color: '#E5E7EB',
    marginBottom: 14,
    lineHeight: 20,
  },
  primaryButton: {
    backgroundColor: PRIMARY,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  primaryButtonText: {
    color: '#FDF2F8',
    fontWeight: '700',
    fontSize: 15,
  },
  helperRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  badge: {
    flexDirection: 'column',
    gap: 4,
    backgroundColor: 'rgba(2, 6, 23, 0.6)',
    borderWidth: 1,
    borderColor: '#1F2937',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  badgeLabel: {
    color: '#9CA3AF',
    fontSize: 11,
  },
  badgeValue: {
    color: '#F9A8D4',
    fontSize: 13,
    fontWeight: '600',
  },
});
