import { View, Text, Pressable, ScrollView, Image } from "react-native";
import { Link } from "expo-router";
import { styles } from "@/styles/index.styles";

function HeroIllustration() {
  return (
    <View style={styles.heroIllustration}>
      {/* <Text style={{ fontSize: 120, textAlign: "center" }}>🧘‍♀️</Text> */}
      <Image
        source={require("@/assets/images/silence.png")}
        style={{ width: "100%", height: "100%" }}
      />
    </View>
  );
}

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.appName}>Daily Wahala</Text>
          <Text style={styles.greeting}>Good morning, Alex</Text>
        </View>
        <Pressable style={styles.profileBtn}>
          <Text style={styles.icon}>👤</Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <HeroIllustration />
          <Text style={styles.heroQuestion}>How are you feeling?</Text>
          <Text style={styles.heroSubtext}>
            Take a moment to check in with yourself
          </Text>

          <Link href="/reaction_step" asChild>
            <Pressable style={styles.ctaBtn}>
              <Text style={styles.ctaBtnText}>Start Check-in</Text>
            </Pressable>
          </Link>

          <Link href="/detail" asChild>
            <Pressable style={styles.quickActionBtn}>
              <Text style={styles.quickActionText}>Quick Journal</Text>
            </Pressable>
          </Link>

          <View style={styles.streakContainer}>
            <Text style={styles.streakText}>Current Streak:</Text>
            <Text style={styles.streakNumber}>5</Text>
            <Text style={styles.streakText}>🔥</Text>
          </View>
        </View>

        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recent Entries</Text>

          <Pressable style={styles.recentCard}>
            <Text style={styles.recentEmoji}>😊</Text>
            <View style={styles.recentContent}>
              <Text style={styles.recentEmotion}>Calm & Peaceful</Text>
              <Text style={styles.recentTime}>2 hours ago</Text>
            </View>
          </Pressable>

          <Pressable style={styles.recentCard}>
            <Text style={styles.recentEmoji}>😤</Text>
            <View style={styles.recentContent}>
              <Text style={styles.recentEmotion}>Frustrated</Text>
              <Text style={styles.recentTime}>Yesterday</Text>
            </View>
          </Pressable>

          <Text style={[styles.sectionTitle, { marginTop: 24 }]}>
            This Week
          </Text>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Check-ins</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>7.2</Text>
              <Text style={styles.statLabel}>Avg Mood</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <Pressable style={styles.sosBtn}>
        <Text style={styles.sosText}>⚠️</Text>
      </Pressable>

      <View style={styles.nav}>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIconActive}>🏠</Text>
          <Text style={styles.navLabelActive}>Home</Text>
        </Pressable>
        <Link href="/reflection_logs" asChild>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIcon}>📋</Text>
            <Text style={styles.navLabel}>Logs</Text>
          </Pressable>
        </Link>
        <Link href="/insights" asChild>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIcon}>📊</Text>
            <Text style={styles.navLabel}>Insights</Text>
          </Pressable>
        </Link>
        <Link href="/settings" asChild>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIcon}>⚙️</Text>
            <Text style={styles.navLabel}>Settings</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
