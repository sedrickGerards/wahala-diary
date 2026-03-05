import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import Svg, { Defs, LinearGradient, Stop, Path } from 'react-native-svg';

export default function Dashboard() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Daily Trouble</Text>
            <Text style={styles.subtitle}>Dashboard Overview</Text>
          </View>
          <Pressable style={styles.profileBtn}>
            <Text style={styles.icon}>👤</Text>
          </Pressable>
        </View>

        <View style={styles.main}>
          <View style={styles.pulseCard}>
            <View style={styles.pulseHeader}>
              <View>
                <Text style={styles.pulseLabel}>PULSE</Text>
                <Text style={styles.pulseValue}>Stable</Text>
              </View>
              <View style={styles.trendBadge}>
                <Text style={styles.trendText}>↗ +2%</Text>
              </View>
            </View>
            <View style={styles.chartContainer}>
              <Svg width="100%" height={128} viewBox="0 0 400 120">
                <Defs>
                  <LinearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0%" stopColor="#5d6f52" stopOpacity="0.2" />
                    <Stop offset="100%" stopColor="#5d6f52" stopOpacity="0" />
                  </LinearGradient>
                </Defs>
                <Path d="M0,80 Q50,20 100,60 T200,40 T300,90 T400,20" fill="none" stroke="#5d6f52" strokeLinecap="round" strokeWidth="3" />
                <Path d="M0,80 Q50,20 100,60 T200,40 T300,90 T400,20 V120 H0 Z" fill="url(#chartGradient)" />
              </Svg>
            </View>
            <View style={styles.chartLabels}>
              <Text style={styles.chartLabel}>12AM</Text>
              <Text style={styles.chartLabel}>6AM</Text>
              <Text style={styles.chartLabel}>12PM</Text>
              <Text style={styles.chartLabel}>6PM</Text>
            </View>
          </View>

          <Pressable style={styles.sosBtn}>
            <Text style={styles.sosText}>⚠ SOS</Text>
          </Pressable>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📅</Text>
              <Text style={styles.statLabel}>ACTIVE LOGS</Text>
              <Text style={styles.statValue}>12</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>⚡</Text>
              <Text style={styles.statLabel}>RESPONSE</Text>
              <Text style={styles.statValue}>Fast</Text>
            </View>
          </View>

          <View style={styles.actionContainer}>
            <Pressable style={styles.actionBtn}>
              <View style={styles.actionIconContainer}>
                <Text style={styles.actionIcon}>+</Text>
              </View>
              <Text style={styles.actionText}>+ Log a Trouble</Text>
            </Pressable>
            <Text style={styles.actionHint}>Hold to quickly report</Text>
          </View>
        </View>

        <View style={styles.nav}>
          <Link href="/" asChild>
            <Pressable style={styles.navItem}>
              <Text style={styles.navIconActive}>🏠</Text>
              <Text style={styles.navLabelActive}>Home</Text>
            </Pressable>
          </Link>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIcon}>📋</Text>
            <Text style={styles.navLabel}>Logs</Text>
          </Pressable>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIcon}>📊</Text>
            <Text style={styles.navLabel}>Trends</Text>
          </Pressable>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIcon}>⚙️</Text>
            <Text style={styles.navLabel}>Settings</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F7F2' },
  content: { maxWidth: 448, marginHorizontal: 'auto', width: '100%' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 32, paddingBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#5d6f52' },
  subtitle: { fontSize: 10, fontWeight: '500', color: '#5d6f52', opacity: 0.6, textTransform: 'uppercase', letterSpacing: 1.5 },
  profileBtn: { backgroundColor: '#5d6f52', opacity: 0.1, padding: 12, borderRadius: 12 },
  icon: { fontSize: 20 },
  main: { flex: 1, paddingHorizontal: 24, paddingVertical: 16, gap: 24 },
  pulseCard: { backgroundColor: '#fff', borderRadius: 16, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, borderWidth: 1, borderColor: '#5d6f52', opacity: 0.05 },
  pulseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  pulseLabel: { fontSize: 12, fontWeight: '600', color: '#5d6f52', opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1 },
  pulseValue: { fontSize: 30, fontWeight: 'bold', color: '#1e293b', marginTop: 4 },
  trendBadge: { backgroundColor: '#f0fdf4', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  trendText: { color: '#16a34a', fontSize: 12, fontWeight: 'bold' },
  chartContainer: { height: 128, width: '100%', marginTop: 16 },
  chartLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  chartLabel: { fontSize: 10, fontWeight: 'bold', color: '#5d6f52', opacity: 0.4, textTransform: 'uppercase' },
  sosBtn: { position: 'absolute', top: 32, right: 24, backgroundColor: '#ef4444', opacity: 0.8, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  sosText: { color: '#fff', fontSize: 14, fontWeight: 'bold', letterSpacing: 1 },
  statsGrid: { flexDirection: 'row', gap: 16 },
  statCard: { flex: 1, backgroundColor: '#E8DCC4', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(93, 111, 82, 0.05)' },
  statIcon: { fontSize: 20, marginBottom: 8 },
  statLabel: { fontSize: 10, color: '#5d6f52', opacity: 0.6, fontWeight: '500', textTransform: 'uppercase' },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#5d6f52' },
  actionContainer: { alignItems: 'center', paddingVertical: 40 },
  actionBtn: { width: 192, height: 192, borderRadius: 96, backgroundColor: '#5d6f52', shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16, alignItems: 'center', justifyContent: 'center', gap: 12, borderWidth: 8, borderColor: '#fff' },
  actionIconContainer: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 16, borderRadius: 999 },
  actionIcon: { color: '#fff', fontSize: 36, fontWeight: '300' },
  actionText: { color: '#fff', fontWeight: 'bold', fontSize: 14, letterSpacing: 0.5 },
  actionHint: { color: '#5d6f52', opacity: 0.5, fontSize: 12, fontWeight: '500', marginTop: 24, textTransform: 'uppercase', letterSpacing: 1.5 },
  nav: { backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#5d6f52', opacity: 0.1, paddingHorizontal: 24, paddingVertical: 16, flexDirection: 'row', justifyContent: 'space-between', maxWidth: 384, marginHorizontal: 'auto' },
  navItem: { alignItems: 'center', gap: 4 },
  navIconActive: { fontSize: 24 },
  navLabelActive: { fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: -0.5, color: '#5d6f52' },
  navIcon: { fontSize: 24, opacity: 0.4 },
  navLabel: { fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: -0.5, color: '#5d6f52', opacity: 0.4 },
});