import { View, Text, Pressable, TextInput, ScrollView } from 'react-native';
import { useState } from 'react';
import { styles } from '@/styles/detail.styles';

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