import { View, Text, Pressable, ScrollView } from "react-native";
import { styles } from "@/styles/insights.styles";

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

        <View style={styles.sectionWithPadding}>
          <Text style={styles.sectionTitle}>Common Triggers</Text>
          <View style={styles.triggerList}>
            <View style={styles.triggerItem}>
              <View style={styles.triggerLeft}>
                <View style={styles.triggerIcon}>
                  <Text>💼</Text>
                </View>
                <View>
                  <Text style={styles.triggerName}>Work Deadlines</Text>
                  <Text style={styles.triggerLink}>
                    Linked to &apos;Anxiety&apos;
                  </Text>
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
                  <Text style={styles.triggerLink}>
                    Linked to &apos;Low Energy&apos;
                  </Text>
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
