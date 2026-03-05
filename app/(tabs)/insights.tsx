import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";

export default function Insights() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Trends & Insights</Text>
        <Pressable style={styles.calendarBtn}>
          <Text style={styles.calendarIcon}>📅</Text>
        </Pressable>
      </View>

      <View style={styles.tabs}>
        <Pressable style={styles.tabActive}>
          <Text style={styles.tabTextActive}>Weekly</Text>
        </Pressable>
        <Pressable style={styles.tab}>
          <Text style={styles.tabText}>Monthly</Text>
        </Pressable>
        <Pressable style={styles.tab}>
          <Text style={styles.tabText}>Yearly</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>WEEKLY HARMONY</Text>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Emotional Pulse</Text>
            <View style={styles.trendBadge}>
              <Text style={styles.trendText}>↗ 12%</Text>
            </View>
          </View>
          <View style={styles.chartPlaceholder}>
            <Text style={styles.chartText}>Chart Area</Text>
          </View>
          <View style={styles.chartLabels}>
            <Text style={styles.chartLabel}>MON</Text>
            <Text style={styles.chartLabel}>TUE</Text>
            <Text style={styles.chartLabel}>WED</Text>
            <Text style={styles.chartLabel}>THU</Text>
            <Text style={styles.chartLabel}>FRI</Text>
            <Text style={styles.chartLabel}>SAT</Text>
            <Text style={styles.chartLabel}>SUN</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Emotions</Text>
          <View style={styles.emotionGrid}>
            <View style={styles.emotionCard}>
              <View style={styles.emotionHeader}>
                <Text style={styles.emotionIcon}>😊</Text>
                <Text style={styles.emotionName}>Serenity</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: "75%" }]} />
              </View>
              <Text style={styles.emotionCount}>Logged 12 times</Text>
            </View>
            <View style={styles.emotionCard}>
              <View style={styles.emotionHeader}>
                <Text style={styles.emotionIcon}>🧘</Text>
                <Text style={styles.emotionName}>Focus</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: "45%" }]} />
              </View>
              <Text style={styles.emotionCount}>Logged 8 times</Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, { paddingBottom: 96 }]}>
          <Text style={styles.sectionTitle}>Common Triggers</Text>
          <View style={styles.triggerList}>
            <View style={styles.triggerItem}>
              <View style={styles.triggerLeft}>
                <View style={styles.triggerIcon}>
                  <Text>💼</Text>
                </View>
                <View>
                  <Text style={styles.triggerName}>Work Deadlines</Text>
                  <Text style={styles.triggerLink}>Linked to &apos;Anxiety&apos;</Text>
                </View>
              </View>
              <Text style={styles.triggerPercent}>42%</Text>
            </View>
            <View style={styles.triggerItem}>
              <View style={styles.triggerLeft}>
                <View style={styles.triggerIcon}>
                  <Text>☕</Text>
                </View>
                <View>
                  <Text style={styles.triggerName}>Caffeine Intake</Text>
                  <Text style={styles.triggerLink}>
                    Linked to &apos;Restlessness&apos;
                  </Text>
                </View>
              </View>
              <Text style={styles.triggerPercent}>28%</Text>
            </View>
            <View style={styles.triggerItem}>
              <View style={styles.triggerLeft}>
                <View style={styles.triggerIcon}>
                  <Text>🛌</Text>
                </View>
                <View>
                  <Text style={styles.triggerName}>Late Night Screen</Text>
                  <Text style={styles.triggerLink}>Linked to &apos;Low Energy&apos;</Text>
                </View>
              </View>
              <Text style={styles.triggerPercent}>15%</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.nav}>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Dashboard</Text>
        </Pressable>
        <Pressable style={styles.navItemActive}>
          <Text style={styles.navIconActive}>📊</Text>
          <Text style={styles.navLabelActive}>Insights</Text>
        </Pressable>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>📖</Text>
          <Text style={styles.navLabel}>Journal</Text>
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
  container: { flex: 1, backgroundColor: "#f7f7f7" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingBottom: 8,
    justifyContent: "space-between",
    backgroundColor: "rgba(247, 247, 247, 0.8)",
  },
  backBtn: {
    width: 48,
    height: 48,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  backIcon: { fontSize: 24, color: "#0f172a" },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
  },
  calendarBtn: {
    width: 48,
    height: 48,
    alignItems: "flex-end",
    justifyContent: "center",
  },
  calendarIcon: { fontSize: 20 },
  tabs: {
    flexDirection: "row",
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(93, 111, 82, 0.1)",
    gap: 32,
  },
  tab: {
    paddingBottom: 12,
    paddingTop: 16,
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
  },
  tabActive: {
    paddingBottom: 12,
    paddingTop: 16,
    borderBottomWidth: 3,
    borderBottomColor: "#5d6f52",
  },
  tabText: { fontSize: 14, fontWeight: "bold", color: "#64748b" },
  tabTextActive: { fontSize: 14, fontWeight: "bold", color: "#5d6f52" },
  content: { flex: 1, padding: 16 },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(93, 111, 82, 0.1)",
    marginBottom: 24,
  },
  cardLabel: {
    color: "#5d6f52",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginTop: 4,
  },
  cardTitle: { fontSize: 24, fontWeight: "bold" },
  trendBadge: {
    backgroundColor: "#dcfce7",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  trendText: { color: "#16a34a", fontSize: 12, fontWeight: "bold" },
  chartPlaceholder: {
    height: 128,
    backgroundColor: "rgba(93, 111, 82, 0.05)",
    borderRadius: 8,
    marginTop: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  chartText: { color: "#94a3b8", fontSize: 14 },
  chartLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    paddingHorizontal: 4,
  },
  chartLabel: { fontSize: 11, fontWeight: "bold", color: "#94a3b8" },
  section: { gap: 12, marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", paddingHorizontal: 4 },
  emotionGrid: { flexDirection: "row", gap: 12 },
  emotionCard: {
    flex: 1,
    gap: 8,
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(93, 111, 82, 0.05)",
  },
  emotionHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  emotionIcon: { fontSize: 20 },
  emotionName: { fontWeight: "bold", fontSize: 14 },
  progressBar: {
    width: "100%",
    backgroundColor: "#f1f5f9",
    height: 6,
    borderRadius: 999,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#5d6f52",
    borderRadius: 999,
  },
  emotionCount: { fontSize: 12, color: "#64748b", fontWeight: "500" },
  triggerList: { gap: 8 },
  triggerItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(93, 111, 82, 0.05)",
  },
  triggerLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  triggerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(93, 111, 82, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  triggerName: { fontWeight: "bold", fontSize: 14 },
  triggerLink: { fontSize: 12, color: "#64748b" },
  triggerPercent: { fontSize: 14, fontWeight: "bold", color: "#64748b" },
  nav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: "rgba(93, 111, 82, 0.1)",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 12,
  },
  navItem: { flex: 1, alignItems: "center", gap: 4 },
  navItemActive: { flex: 1, alignItems: "center", gap: 4 },
  navIcon: { fontSize: 24, opacity: 0.4 },
  navIconActive: { fontSize: 24 },
  navLabel: { fontSize: 10, fontWeight: "500" },
  navLabelActive: { fontSize: 10, fontWeight: "bold" },
});
