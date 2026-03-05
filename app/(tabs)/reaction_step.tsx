import { View, Text, Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Link } from 'expo-router';
import { useState } from 'react';

export default function ReactionStep() {
  const [selectedEmotion, setSelectedEmotion] = useState('Angry');
  const [selectedRefinement, setSelectedRefinement] = useState('');

  const emotions = [
    { name: 'Sad', icon: '💧', color: '#3b82f6' },
    { name: 'Angry', icon: '🔥', color: '#5E7153' },
    { name: 'Fear', icon: '👁️', color: '#a855f7' },
    { name: 'Joy', icon: '☀️', color: '#ca8a04' },
    { name: 'Disgust', icon: '😞', color: '#16a34a' },
    { name: 'Surprised', icon: '✨', color: '#f97316' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Daily Reflection</Text>
        <View style={styles.spacer} />
      </View>

      <View style={styles.progress}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>STEP 1 OF 3</Text>
          <Text style={styles.progressPercent}>30% Complete</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
      </View>

      <ScrollView style={styles.main}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>How are you{`\n`}feeling?</Text>
          <Text style={styles.description}>Select the emotion that resonates most.</Text>
        </View>

        <View style={styles.emotionGrid}>
          {emotions.map((emotion) => (
            <Pressable
              key={emotion.name}
              style={[
                styles.emotionBtn,
                selectedEmotion === emotion.name && styles.emotionBtnSelected,
              ]}
              onPress={() => setSelectedEmotion(emotion.name)}>
              <Text style={styles.emotionIcon}>{emotion.icon}</Text>
              <Text style={[styles.emotionText, selectedEmotion === emotion.name && styles.emotionTextSelected]}>
                {emotion.name}
              </Text>
              {selectedEmotion === emotion.name && (
                <Text style={styles.checkIcon}>✓</Text>
              )}
            </Pressable>
          ))}
        </View>

        {selectedEmotion === 'Angry' && (
          <View style={styles.refinementSection}>
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>REFINE YOUR FEELING</Text>
              <View style={styles.dividerLine} />
            </View>
            <View style={styles.refinementOptions}>
              <Pressable style={styles.refinementBtn} onPress={() => setSelectedRefinement('Frustrated')}>
                <View style={styles.refinementLeft}>
                  <View style={styles.dot} />
                  <Text style={styles.refinementText}>Frustrated</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
              <Pressable style={styles.refinementBtn} onPress={() => setSelectedRefinement('Annoyed')}>
                <View style={styles.refinementLeft}>
                  <View style={styles.dot} />
                  <Text style={styles.refinementText}>Annoyed</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.continueBtn}>
          <Text style={styles.continueText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F7F2' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 24, paddingBottom: 8 },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 20 },
  backIcon: { fontSize: 24, color: '#475569' },
  headerTitle: { fontSize: 18, fontWeight: '600' },
  spacer: { width: 40 },
  progress: { paddingHorizontal: 24, paddingVertical: 16 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 },
  progressLabel: { fontSize: 12, fontWeight: '500', color: '#5E7153', textTransform: 'uppercase', letterSpacing: 1 },
  progressPercent: { fontSize: 10, fontWeight: '600', color: '#64748b' },
  progressBar: { height: 6, width: '100%', backgroundColor: '#E8DCC4', borderRadius: 999, overflow: 'hidden' },
  progressFill: { height: '100%', width: '30%', backgroundColor: '#5E7153', borderRadius: 999 },
  main: { flex: 1, paddingHorizontal: 24, paddingBottom: 48 },
  titleSection: { marginTop: 16, marginBottom: 32 },
  title: { fontSize: 30, fontWeight: 'bold', lineHeight: 36, color: '#0f172a' },
  description: { marginTop: 8, color: '#64748b', fontWeight: '500' },
  emotionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  emotionBtn: { width: '47%', aspectRatio: 1, borderRadius: 16, backgroundColor: 'rgba(147, 197, 253, 0.1)', alignItems: 'center', justifyContent: 'center', gap: 12, borderWidth: 1, borderColor: 'transparent' },
  emotionBtnSelected: { backgroundColor: 'rgba(94, 113, 83, 0.1)', borderColor: '#5E7153', borderWidth: 2 },
  emotionIcon: { fontSize: 30 },
  emotionText: { fontWeight: '600', color: '#475569' },
  emotionTextSelected: { fontWeight: 'bold', color: '#5E7153' },
  checkIcon: { position: 'absolute', top: 8, right: 8, color: '#5E7153', fontSize: 16 },
  refinementSection: { marginTop: 32, gap: 16 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E8DCC4' },
  dividerText: { fontSize: 10, fontWeight: 'bold', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 2, paddingHorizontal: 8 },
  refinementOptions: { gap: 12 },
  refinementBtn: { width: '100%', padding: 20, backgroundColor: 'rgba(232, 220, 196, 0.3)', borderRadius: 16, borderWidth: 1, borderColor: '#E8DCC4', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  refinementLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(94, 113, 83, 0.4)' },
  refinementText: { fontSize: 18, fontWeight: '500', color: '#1e293b' },
  chevron: { fontSize: 24, color: '#94a3b8' },
  footer: { padding: 24, backgroundColor: 'rgba(249, 247, 242, 0.8)' },
  continueBtn: { width: '100%', paddingVertical: 16, backgroundColor: '#5E7153', borderRadius: 16, shadowColor: '#5E7153', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8 },
  continueText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
});