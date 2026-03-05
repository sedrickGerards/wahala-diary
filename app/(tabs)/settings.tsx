import { View, Text, Pressable, ScrollView, StyleSheet, Image } from 'react-native';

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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f7f7' },
  header: { backgroundColor: 'rgba(247, 247, 247, 0.8)', borderBottomWidth: 1, borderBottomColor: 'rgba(93, 111, 82, 0.1)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16 },
  backBtn: { padding: 8, borderRadius: 999 },
  backIcon: { fontSize: 24, color: '#5d6f52' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: 'bold', paddingRight: 40 },
  content: { flex: 1, paddingBottom: 96 },
  profile: { padding: 24, flexDirection: 'row', alignItems: 'center', gap: 24, marginBottom: 32 },
  avatarContainer: { position: 'relative' },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(93, 111, 82, 0.2)', borderWidth: 2, borderColor: 'rgba(93, 111, 82, 0.3)' },
  editBtn: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#5d6f52', padding: 6, borderRadius: 999, borderWidth: 2, borderColor: '#f7f7f7' },
  editIcon: { fontSize: 14 },
  profileName: { fontSize: 20, fontWeight: 'bold' },
  profileEmail: { color: 'rgba(93, 111, 82, 0.7)', fontSize: 14 },
  badge: { marginTop: 8, backgroundColor: 'rgba(93, 111, 82, 0.1)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999, alignSelf: 'flex-start' },
  badgeText: { color: '#5d6f52', fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  section: { gap: 4, marginBottom: 32 },
  sectionTitle: { paddingHorizontal: 8, fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 2, color: 'rgba(93, 111, 82, 0.6)', marginBottom: 12 },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, backgroundColor: '#fff', borderRadius: 12, marginHorizontal: 24, marginBottom: 4 },
  menuIcon: { width: 40, height: 40, borderRadius: 8, backgroundColor: 'rgba(93, 111, 82, 0.1)', alignItems: 'center', justifyContent: 'center' },
  menuContent: { flex: 1 },
  menuTitle: { fontWeight: '600' },
  menuSubtitle: { fontSize: 12, color: '#64748b' },
  chevron: { fontSize: 24, color: '#94a3b8' },
  toggle: { width: 44, height: 24, backgroundColor: '#5d6f52', borderRadius: 12, justifyContent: 'center', paddingHorizontal: 2 },
  toggleActive: { width: 20, height: 20, backgroundColor: '#fff', borderRadius: 10, alignSelf: 'flex-end' },
  themeTag: { backgroundColor: 'rgba(93, 111, 82, 0.1)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  themeTagText: { fontSize: 12, fontWeight: '500', color: '#5d6f52' },
  externalIcon: { fontSize: 20, color: '#94a3b8' },
  footer: { marginTop: 48, alignItems: 'center' },
  logoutBtn: { paddingHorizontal: 24, paddingVertical: 8, borderRadius: 12 },
  logoutText: { color: '#ef4444', fontWeight: '600' },
  version: { marginTop: 16, fontSize: 10, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1.5 },
  nav: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(255, 255, 255, 0.9)', borderTopWidth: 1, borderTopColor: 'rgba(93, 111, 82, 0.1)', paddingHorizontal: 16, paddingBottom: 24, paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between' },
  navItem: { flex: 1, alignItems: 'center', gap: 4 },
  navItemActive: { flex: 1, alignItems: 'center', gap: 4 },
  navIcon: { fontSize: 24, opacity: 0.4 },
  navIconActive: { fontSize: 24 },
  navLabel: { fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, opacity: 0.4 },
  navLabelActive: { fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, color: '#5d6f52' },
});