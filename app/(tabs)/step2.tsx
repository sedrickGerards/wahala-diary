import { View, Text, Pressable, TextInput, ScrollView } from 'react-native';
import { useState } from 'react';
import { styles } from '@/styles/step2.styles';

export default function Step2() {
  const [selectedTriggers, setSelectedTriggers] = useState(['Family', 'Self']);
  const [note, setNote] = useState('');

  const triggers = [
    { name: 'Work', icon: '💼' },
    { name: 'Family', icon: '👨‍👩‍👧' },
    { name: 'Social', icon: '👥' },
    { name: 'Health', icon: '❤️' },
    { name: 'Finance', icon: '💰' },
    { name: 'Leisure', icon: '🎭' },
    { name: 'Self', icon: '👤' },
  ];

  const toggleTrigger = (name: string) => {
    setSelectedTriggers(prev =>
      prev.includes(name) ? prev.filter(t => t !== name) : [...prev, name]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Reflection</Text>
        <View style={styles.spacer} />
      </View>

      <View style={styles.progress}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>STEP 2 OF 3</Text>
          <Text style={styles.progressPercent}>66% Complete</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
      </View>

      <ScrollView style={styles.main}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>What triggered{`\n`}this?</Text>
          <Text style={styles.description}>Select the areas of life involved.</Text>
        </View>

        <View style={styles.triggerGrid}>
          {triggers.map((trigger) => (
            <Pressable
              key={trigger.name}
              style={selectedTriggers.includes(trigger.name) ? styles.triggerBtnActive : styles.triggerBtn}
              onPress={() => toggleTrigger(trigger.name)}>
              <Text style={styles.triggerIcon}>{trigger.icon}</Text>
              <Text style={selectedTriggers.includes(trigger.name) ? styles.triggerTextActive : styles.triggerText}>
                {trigger.name}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.noteContainer}>
          <TextInput
            style={styles.noteInput}
            placeholder="Add a quick note about what happened... (optional)"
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
          <Pressable style={styles.nextBtn}>
            <Text style={styles.nextBtnText}>Next Step</Text>
          </Pressable>
        </View>
        <View style={styles.nav}>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIcon}>🏠</Text>
            <Text style={styles.navLabel}>Home</Text>
          </Pressable>
          <Pressable style={styles.navItem}>
            <Text style={styles.navIconActive}>✏️</Text>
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
