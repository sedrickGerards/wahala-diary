import { View, Text, Pressable, TextInput, ScrollView } from 'react-native';
import { useState } from 'react';
import { styles } from '@/styles/step3.styles';

export default function Step3() {
  const [selectedBody, setSelectedBody] = useState(['Tension', 'Heavy']);
  const [note, setNote] = useState('');

  const bodyStates = ['Tension', 'Calm', 'Fluttery', 'Heavy', 'Light', 'Achy'];

  const toggleBody = (state: string) => {
    setSelectedBody(prev =>
      prev.includes(state) ? prev.filter(s => s !== state) : [...prev, state]
    );
  };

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
          <Text style={styles.progressLabel}>STEP 3 OF 3</Text>
          <Text style={styles.progressPercent}>100% Complete</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
      </View>

      <ScrollView style={styles.main}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>Check in with{`\n`}your body</Text>
          <Text style={styles.description}>How are you physically feeling right now?</Text>
        </View>

        <View style={styles.bodyGrid}>
          {bodyStates.map((state) => (
            <Pressable
              key={state}
              style={selectedBody.includes(state) ? styles.bodyBtnActive : styles.bodyBtn}
              onPress={() => toggleBody(state)}>
              <View style={selectedBody.includes(state) ? styles.dotActive : styles.dot} />
              <Text style={selectedBody.includes(state) ? styles.bodyTextActive : styles.bodyText}>
                {state}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.noteSection}>
          <Text style={styles.noteLabel}>Add a quick note...</Text>
          <TextInput
            style={styles.noteInput}
            placeholder="Is there anything specific you notice?"
            placeholderTextColor="#94a3b8"
            multiline
            numberOfLines={3}
            value={note}
            onChangeText={setNote}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerContent}>
          <Pressable style={styles.finishBtn}>
            <Text style={styles.finishBtnText}>Finish Reflection</Text>
          </Pressable>
        </View>
        <View style={styles.nav}>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIcon}>🏠</Text>
            <Text style={styles.navLabel}>Home</Text>
          </Pressable>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIconActive}>🧘</Text>
            <Text style={styles.navLabelActive}>Reflect</Text>
          </Pressable>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIcon}>📜</Text>
            <Text style={styles.navLabel}>History</Text>
          </Pressable>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIcon}>👤</Text>
            <Text style={styles.navLabel}>Profile</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
