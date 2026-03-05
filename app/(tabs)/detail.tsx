import { View, Text, Pressable, TextInput, ScrollView, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function Detail() {
  const [intensity, setIntensity] = useState(7);
  const [text, setText] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Daily Trouble</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Feeling Anxious</Text>
        </View>
        <Text style={styles.title}>Reflect on your trouble</Text>

        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            placeholder="Describe your trouble...\n\nToday I noticed that..."
            placeholderTextColor="#5d6f52"
            multiline
            numberOfLines={10}
            value={text}
            onChangeText={setText}
          />
        </View>

        <View style={styles.intensityCard}>
          <View style={styles.intensityHeader}>
            <Text style={styles.intensityTitle}>Intensity</Text>
            <View style={styles.intensityBadge}>
              <Text style={styles.intensityValue}>{intensity}</Text>
            </View>
          </View>
          <View style={styles.sliderContainer}>
            <View style={styles.sliderTrack}>
              <View style={[styles.sliderFill, { width: `${intensity * 10}%` }]} />
            </View>
            <View style={styles.sliderLabels}>
              <Text style={styles.sliderLabel}>Mild</Text>
              <Text style={styles.sliderLabel}>Moderate</Text>
              <Text style={styles.sliderLabel}>Severe</Text>
            </View>
          </View>
        </View>

        <Pressable style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save Reflection</Text>
        </Pressable>
      </ScrollView>

      <View style={styles.nav}>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </Pressable>
        <Pressable style={styles.navItemActive}>
          <Text style={styles.navIconActive}>✏️</Text>
          <Text style={styles.navLabelActive}>Reflect</Text>
        </Pressable>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>📜</Text>
          <Text style={styles.navLabel}>History</Text>
        </Pressable>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>⚙️</Text>
          <Text style={styles.navLabel}>Settings</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f7f7' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16, backgroundColor: 'rgba(247, 247, 247, 0.8)', justifyContent: 'space-between' },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 24, color: '#0f172a' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', flex: 1, textAlign: 'center', paddingRight: 40 },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 16, paddingBottom: 96 },
  badge: { backgroundColor: 'rgba(93, 111, 82, 0.1)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999, alignSelf: 'flex-start', marginBottom: 12 },
  badgeText: { color: '#5d6f52', fontSize: 14, fontWeight: '600' },
  title: { fontSize: 30, fontWeight: 'bold', lineHeight: 36, color: '#0f172a', marginBottom: 32 },
  textAreaContainer: { marginBottom: 32, position: 'relative' },
  textArea: { backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: 'rgba(93, 111, 82, 0.2)', padding: 16, minHeight: 280, fontSize: 16, textAlignVertical: 'top' },
  intensityCard: { marginBottom: 40, padding: 20, borderRadius: 16, backgroundColor: 'rgba(93, 111, 82, 0.05)', borderWidth: 1, borderColor: 'rgba(93, 111, 82, 0.1)' },
  intensityHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  intensityTitle: { fontSize: 18, fontWeight: 'bold', color: '#0f172a' },
  intensityBadge: { backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2 },
  intensityValue: { color: '#5d6f52', fontWeight: 'bold', fontSize: 20 },
  sliderContainer: { paddingHorizontal: 8 },
  sliderTrack: { height: 8, backgroundColor: 'rgba(93, 111, 82, 0.2)', borderRadius: 8, overflow: 'hidden' },
  sliderFill: { height: '100%', backgroundColor: '#5d6f52', borderRadius: 8 },
  sliderLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, paddingHorizontal: 4 },
  sliderLabel: { fontSize: 12, color: '#64748b', fontWeight: '500' },
  saveBtn: { paddingVertical: 16, paddingHorizontal: 24, borderRadius: 12, backgroundColor: '#5d6f52', shadowColor: '#5d6f52', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8 },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 18, textAlign: 'center' },
  nav: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(247, 247, 247, 0.95)', borderTopWidth: 1, borderTopColor: 'rgba(93, 111, 82, 0.1)', paddingHorizontal: 16, paddingBottom: 16, paddingTop: 8, flexDirection: 'row', gap: 8 },
  navItem: { flex: 1, alignItems: 'center', gap: 4 },
  navItemActive: { flex: 1, alignItems: 'center', gap: 4 },
  navIcon: { fontSize: 24, opacity: 0.4 },
  navIconActive: { fontSize: 24 },
  navLabel: { fontSize: 10, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.5, color: '#64748b' },
  navLabelActive: { fontSize: 10, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.5, color: '#5d6f52' },
});