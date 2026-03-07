import { View, Text, Pressable, ScrollView } from "react-native";
import { Link } from "expo-router";
import Svg, { Defs, LinearGradient, Stop, Path } from "react-native-svg";
import { styles } from "@/styles/index.styles";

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
                  <LinearGradient
                    id="chartGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <Stop offset="0%" stopColor="#5d6f52" stopOpacity="0.2" />
                    <Stop offset="100%" stopColor="#5d6f52" stopOpacity="0" />
                  </LinearGradient>
                </Defs>
                <Path
                  d="M0,80 Q50,20 100,60 T200,40 T300,90 T400,20"
                  fill="none"
                  stroke="#5d6f52"
                  strokeLinecap="round"
                  strokeWidth="3"
                />
                <Path
                  d="M0,80 Q50,20 100,60 T200,40 T300,90 T400,20 V120 H0 Z"
                  fill="url(#chartGradient)"
                />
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
