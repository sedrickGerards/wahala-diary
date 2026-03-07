// import { Image } from 'expo-image';
// import { Platform, StyleSheet } from 'react-native';

// import { HelloWave } from '@/components/hello-wave';
// import ParallaxScrollView from '@/components/parallax-scroll-view';
// import { ThemedText } from '@/components/themed-text';
// import { ThemedView } from '@/components/themed-view';
// import { Link } from 'expo-router';

// export default function HomeScreen() {
//   return (
//     <ParallaxScrollView
//       headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
//       headerImage={
//         <Image
//           source={require('@/assets/images/partial-react-logo.png')}
//           style={styles.reactLogo}
//         />
//       }>
//       <ThemedView style={styles.titleContainer}>
//         <ThemedText type="title">Welcome!</ThemedText>
//         <HelloWave />
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 1: Try it</ThemedText>
//         <ThemedText>
//           Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
//           Press{' '}
//           <ThemedText type="defaultSemiBold">
//             {Platform.select({
//               ios: 'cmd + d',
//               android: 'cmd + m',
//               web: 'F12',
//             })}
//           </ThemedText>{' '}
//           to open developer tools.
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <Link href="/modal">
//           <Link.Trigger>
//             <ThemedText type="subtitle">Step 2: Explore</ThemedText>
//           </Link.Trigger>
//           <Link.Preview />
//           <Link.Menu>
//             <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
//             <Link.MenuAction
//               title="Share"
//               icon="square.and.arrow.up"
//               onPress={() => alert('Share pressed')}
//             />
//             <Link.Menu title="More" icon="ellipsis">
//               <Link.MenuAction
//                 title="Delete"
//                 icon="trash"
//                 destructive
//                 onPress={() => alert('Delete pressed')}
//               />
//             </Link.Menu>
//           </Link.Menu>
//         </Link>

//         <ThemedText>
//           {`Tap the Explore tab to learn more about what's included in this starter app.`}
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
//         <ThemedText>
//           {`When you're ready, run `}
//           <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
//           <ThemedText type="defaultSemiBold">app-example</ThemedText>.
//         </ThemedText>
//       </ThemedView>
//     </ParallaxScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   stepContainer: {
//     gap: 8,
//     marginBottom: 8,
//   },
//   reactLogo: {
//     height: 178,
//     width: 290,
//     bottom: 0,
//     left: 0,
//     position: 'absolute',
//   },
// });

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
            <Text style={styles.title}>Daily Wahala</Text>
            <Text style={styles.subtitle}>Your daily Overview</Text>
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
              <Text style={styles.actionText}>what happened?</Text>
            </Pressable>
            <Text style={styles.actionHint}>Hold to quickly report</Text>
          </View>
        </View>

        {/* tab bar  */}
        {/* <View style={styles.nav}>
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
        </View> */}
      </View>
    </ScrollView>
  );
}
