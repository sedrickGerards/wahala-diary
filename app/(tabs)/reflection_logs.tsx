import { View, Text, Pressable, ScrollView } from 'react-native';
import { styles } from '@/styles/reflection_logs.styles';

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