import { View, Text, Pressable, ScrollView } from "react-native";
import { useState } from "react";
import { styles } from "@/styles/reaction_step.styles";

export default function ReactionStep() {
  const [selectedEmotion, setSelectedEmotion] = useState("Angry");
  const [selectedRefinement, setSelectedRefinement] = useState("");

  const emotions = [
    { name: "Sad", icon: "💧", color: "#3b82f6" },
    { name: "Angry", icon: "🔥", color: "#5E7153" },
    { name: "Fear", icon: "👁️", color: "#a855f7" },
    { name: "Joy", icon: "☀️", color: "#ca8a04" },
    { name: "Disgust", icon: "😞", color: "#16a34a" },
    { name: "Surprised", icon: "✨", color: "#f97316" },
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
          <Text style={styles.description}>
            Select the emotion that resonates most.
          </Text>
        </View>

        <View style={styles.emotionGrid}>
          {emotions.map((emotion) => (
            <Pressable
              key={emotion.name}
              style={[
                styles.emotionBtn,
                selectedEmotion === emotion.name && styles.emotionBtnSelected,
              ]}
              onPress={() => setSelectedEmotion(emotion.name)}
            >
              <Text style={styles.emotionIcon}>{emotion.icon}</Text>
              <Text
                style={[
                  styles.emotionText,
                  selectedEmotion === emotion.name &&
                    styles.emotionTextSelected,
                ]}
              >
                {emotion.name}
              </Text>
              {selectedEmotion === emotion.name && (
                <Text style={styles.checkIcon}>✓</Text>
              )}
            </Pressable>
          ))}
        </View>

        {selectedEmotion === "Angry" && (
          <View style={styles.refinementSection}>
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>REFINE YOUR FEELING</Text>
              <View style={styles.dividerLine} />
            </View>
            <View style={styles.refinementOptions}>
              <Pressable
                style={styles.refinementBtn}
                onPress={() => setSelectedRefinement("Frustrated")}
              >
                <View style={styles.refinementLeft}>
                  <View style={styles.dot} />
                  <Text style={styles.refinementText}>Frustrated</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
              <Pressable
                style={styles.refinementBtn}
                onPress={() => setSelectedRefinement("Annoyed")}
              >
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
