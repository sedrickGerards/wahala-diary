import { View, Text, Pressable, ScrollView } from 'react-native';
import { styles } from '@/styles/settings.styles';

export default function Settings() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.profile}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar} />
            <Pressable style={styles.editBtn}>
              <Text style={styles.editIcon}>✏️</Text>
            </Pressable>
          </View>
          <View>
            <Text style={styles.profileName}>Alex Johnson</Text>
            <Text style={styles.profileEmail}>alex.j@dailytrouble.app</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>PREMIUM MEMBER</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ACCOUNT SETTINGS</Text>
          <Pressable style={styles.menuItem}>
            <View style={styles.menuIcon}>
              <Text>👤</Text>
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Profile Information</Text>
              <Text style={styles.menuSubtitle}>Name, Email, Bio</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
          <View style={styles.menuItem}>
            <View style={styles.menuIcon}>
              <Text>🔔</Text>
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Push Notifications</Text>
              <Text style={styles.menuSubtitle}>Daily reminders and alerts</Text>
            </View>
            <View style={styles.toggle}>
              <View style={styles.toggleActive} />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PRIVACY & EXPERIENCE</Text>
          <Pressable style={styles.menuItem}>
            <View style={styles.menuIcon}>
              <Text>🔒</Text>
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Security & PIN</Text>
              <Text style={styles.menuSubtitle}>FaceID and 4-digit code</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
          <Pressable style={styles.menuItem}>
            <View style={styles.menuIcon}>
              <Text>🎨</Text>
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>App Theme</Text>
              <Text style={styles.menuSubtitle}>Light, Dark, and System</Text>
            </View>
            <View style={styles.themeTag}>
              <Text style={styles.themeTagText}>Soft Light</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SUPPORT</Text>
          <Pressable style={styles.menuItem}>
            <View style={styles.menuIcon}>
              <Text>❓</Text>
            </View>
            <Text style={[styles.menuTitle, { flex: 1 }]}>Help Center</Text>
            <Text style={styles.externalIcon}>↗</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Pressable style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Log Out</Text>
          </Pressable>
          <Text style={styles.version}>VERSION 2.4.0 (BUILD 892)</Text>
        </View>
      </ScrollView>

      <View style={styles.nav}>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </Pressable>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>✅</Text>
          <Text style={styles.navLabel}>Tasks</Text>
        </Pressable>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>📊</Text>
          <Text style={styles.navLabel}>Reports</Text>
        </Pressable>
        <Pressable style={styles.navItemActive}>
          <Text style={styles.navIconActive}>⚙️</Text>
          <Text style={styles.navLabelActive}>Settings</Text>
        </Pressable>
      </View>
    </View>
  );
}