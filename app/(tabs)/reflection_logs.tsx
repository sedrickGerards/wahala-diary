import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';

export default function ReflectionLogs() {
  const logs = [
    { date: 'Oct 24, 2023', intensity: 'High', score: 8, icon: '😞', text: 'Feeling overwhelmed with the new project deadlines. Need to focus on breath work...' },
    { date: 'Oct 23, 2023', intensity: 'Moderate', score: 4, icon: '🙂', text: 'Had a great coffee chat with Sarah today. Felt heard and supported.' },
    { date: 'Oct 22, 2023', intensity: 'Low', score: 2, icon: '😄', text: 'Sunday rest day. Finished the book I was reading. Peaceful afternoon.' },
    { date: 'Oct 21, 2023', intensity: 'Moderate', score: 5, icon: '😐', text: 'Standard Saturday. Did some chores. Feeling a bit tired but okay.' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.menuBtn}>
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Logs</Text>
        <Pressable style={styles.searchBtn}>
          <Text style={styles.searchIcon}>🔍</Text>
        </Pressable>
      </View>

      <View style={styles.tabs}>
        <Pressable style={styles.tabActive}>
          <Text style={styles.tabTextActive}>All</Text>
        </Pressable>
        <Pressable style={styles.tab}>
          <Text style={styles.tabText}>Reflections</Text>
        </Pressable>
        <Pressable style={styles.tab}>
          <Text style={styles.tabText}>Moods</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.streakCard}>
          <View>
            <Text style={styles.streakLabel}>WEEKLY STREAK</Text>
            <Text style={styles.streakValue}>5 Days</Text>
          </View>
          <View style={styles.streakDays}>
            <View style={styles.streakDay}><Text style={styles.streakDayText}>M</Text></View>
            <View style={styles.streakDay}><Text style={styles.streakDayText}>T</Text></View>
            <View style={styles.streakDay}><Text style={styles.streakDayText}>W</Text></View>
            <View style={styles.streakDay}><Text style={styles.streakDayText}>T</Text></View>
            <View style={styles.streakDay}><Text style={styles.streakDayText}>F</Text></View>
          </View>
        </View>

        <View style={styles.logList}>
          {logs.map((log, index) => (
            <Pressable key={index} style={styles.logItem}>
              <View style={styles.logLeft}>
                <View style={styles.logIcon}>
                  <Text style={styles.logEmoji}>{log.icon}</Text>
                </View>
                <View style={styles.logContent}>
                  <Text style={styles.logDate}>{log.date}</Text>
                  <Text style={styles.logIntensity}>Intensity: {log.intensity}</Text>
                  <Text style={styles.logText} numberOfLines={2}>{log.text}</Text>
                </View>
              </View>
              <View style={styles.logRight}>
                <Text style={styles.logScore}>{log.score}/10</Text>
                <Text style={styles.logScoreLabel}>SCORE</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={styles.nav}>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </Pressable>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>✏️</Text>
          <Text style={styles.navLabel}>Reflect</Text>
        </Pressable>
        <Pressable style={styles.navItemActive}>
          <Text style={styles.navIconActive}>📜</Text>
          <Text style={styles.navLabelActive}>Logs</Text>
        </Pressable>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f7f7' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f7f7f7', padding: 16, paddingBottom: 8, justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: 'rgba(93, 111, 82, 0.1)' },
  menuBtn: { width: 48, height: 48, alignItems: 'flex-start', justifyContent: 'center' },
  menuIcon: { fontSize: 24, color: '#5d6f52' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', flex: 1, textAlign: 'center' },
  searchBtn: { width: 48, height: 48, alignItems: 'flex-end', justifyContent: 'center' },
  searchIcon: { fontSize: 20 },
  tabs: { backgroundColor: '#f7f7f7', flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: 'rgba(93, 111, 82, 0.1)', paddingHorizontal: 16, gap: 32 },
  tab: { paddingBottom: 13, paddingTop: 16, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  tabActive: { paddingBottom: 13, paddingTop: 16, borderBottomWidth: 3, borderBottomColor: '#5d6f52' },
  tabText: { fontSize: 14, fontWeight: 'bold', color: '#64748b' },
  tabTextActive: { fontSize: 14, fontWeight: 'bold', color: '#5d6f52' },
  content: { flex: 1, paddingBottom: 80 },
  streakCard: { backgroundColor: 'rgba(93, 111, 82, 0.1)', borderRadius: 12, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', margin: 16 },
  streakLabel: { fontSize: 12, fontWeight: '600', color: '#5d6f52', textTransform: 'uppercase', letterSpacing: 1 },
  streakValue: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
  streakDays: { flexDirection: 'row', marginLeft: -8 },
  streakDay: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#5d6f52', alignItems: 'center', justifyContent: 'center', marginLeft: -8 },
  streakDayText: { color: '#fff', fontSize: 10 },
  logList: { borderTopWidth: 1, borderTopColor: 'rgba(93, 111, 82, 0.05)' },
  logItem: { flexDirection: 'row', gap: 16, backgroundColor: '#f7f7f7', paddingHorizontal: 16, paddingVertical: 16, justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: 'rgba(93, 111, 82, 0.05)' },
  logLeft: { flexDirection: 'row', alignItems: 'flex-start', gap: 16, flex: 1 },
  logIcon: { backgroundColor: 'rgba(93, 111, 82, 0.2)', width: 48, height: 48, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  logEmoji: { fontSize: 24 },
  logContent: { flex: 1, justifyContent: 'center' },
  logDate: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  logIntensity: { color: '#5d6f52', fontSize: 12, fontWeight: '500', marginBottom: 4 },
  logText: { color: '#64748b', fontSize: 14, lineHeight: 20 },
  logRight: { alignItems: 'flex-end' },
  logScore: { fontSize: 18, fontWeight: 'bold', color: '#0f172a' },
  logScoreLabel: { fontSize: 10, color: '#94a3b8', textTransform: 'uppercase' },
  nav: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', gap: 8, borderTopWidth: 1, borderTopColor: 'rgba(93, 111, 82, 0.1)', backgroundColor: '#f7f7f7', paddingHorizontal: 16, paddingBottom: 24, paddingTop: 8 },
  navItem: { flex: 1, alignItems: 'center', gap: 4 },
  navItemActive: { flex: 1, alignItems: 'center', gap: 4 },
  navIcon: { fontSize: 24, opacity: 0.4 },
  navIconActive: { fontSize: 24 },
  navLabel: { fontSize: 12, fontWeight: '500' },
  navLabelActive: { fontSize: 12, fontWeight: 'bold' },
});