import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../src/theme/tokens';

const CLASSES = [5, 6, 7, 8, 9, 10, 11, 12] as const;

const BOARDS = [
  { id: 'CBSE', title: 'CBSE', subtitle: 'NCERT' },
  { id: 'ICSE', title: 'ICSE', subtitle: 'ISC / CISCE' },
  { id: 'OTHER', title: 'Other', subtitle: 'State Boards' },
] as const;

const LANGUAGES = [
  { id: 'en', title: 'English' },
  { id: 'hi', title: 'Hindi (हिंदी)' },
] as const;

export default function OnboardingProfileScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [selectedClass, setSelectedClass] = useState<number>(6);
  const [selectedBoard, setSelectedBoard] = useState<'CBSE' | 'ICSE' | 'OTHER'>('CBSE');
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'hi'>('en');
  const [error, setError] = useState<string | null>(null);

  const handleStartLearning = () => {
    if (fullName.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters)');
      return;
    }
    setError(null);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Top Bar */}
          <View style={styles.topBar}>
            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
            </Pressable>
            <View style={styles.stepPill}>
              <Text style={styles.stepPillText}>Step 3 of 3 • Personalize</Text>
            </View>
            <View style={styles.topBarSpacer} />
          </View>

          {/* Student Name Card */}
          <View style={styles.nameCard}>
            <View style={styles.avatarCircle}>
              <Ionicons name="person" size={24} color={colors.brand.primary} />
            </View>
            <View style={styles.nameInputBlock}>
              <Text style={styles.inputLabel}>Student Full Name</Text>
              <TextInput
                style={styles.nameInput}
                value={fullName}
                onChangeText={(text) => {
                  setFullName(text);
                  if (error) setError(null);
                }}
                placeholder="Aarav Sharma"
                placeholderTextColor={colors.text.secondary}
              />
            </View>
          </View>
          {error && <Text style={styles.errorText}>{error}</Text>}

          {/* Class Selection */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Select Your Class</Text>
            <Text style={styles.sectionMeta}>Classes 5–12</Text>
          </View>
          <Text style={styles.sectionHelper}>
            Only subjects, chapters, video lessons, and chapter tests for this class will be shown.
          </Text>

          <View style={styles.classGrid}>
            {CLASSES.map((cls) => {
              const active = cls === selectedClass;
              return (
                <Pressable
                  key={cls}
                  style={[styles.classChip, active && styles.classChipActive]}
                  onPress={() => setSelectedClass(cls)}
                >
                  <Text style={[styles.classChipText, active && styles.classChipTextActive]}>
                    Class {cls}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Education Board */}
          <Text style={[styles.sectionTitle, styles.sectionMarginTop]}>Education Board</Text>
          <View style={styles.boardRow}>
            {BOARDS.map((board) => {
              const active = board.id === selectedBoard;
              return (
                <Pressable
                  key={board.id}
                  style={[styles.boardCard, active && styles.cardActive]}
                  onPress={() => setSelectedBoard(board.id)}
                >
                  <Text style={[styles.boardTitle, active && styles.textActive]}>
                    {board.title}
                  </Text>
                  <Text style={styles.boardSub}>{board.subtitle}</Text>
                </Pressable>
              );
            })}
          </View>

          {/* Learning Language */}
          <Text style={[styles.sectionTitle, styles.sectionMarginTop]}>Learning Language</Text>
          <View style={styles.langRow}>
            {LANGUAGES.map((lang) => {
              const active = lang.id === selectedLanguage;
              return (
                <Pressable
                  key={lang.id}
                  style={[styles.langCard, active && styles.cardActive]}
                  onPress={() => setSelectedLanguage(lang.id)}
                >
                  <Text style={[styles.langTitle, active && styles.textActive]}>{lang.title}</Text>
                  <Ionicons
                    name={active ? 'checkmark-circle' : 'ellipse-outline'}
                    size={18}
                    color={active ? colors.brand.primary : colors.border.subtle}
                  />
                </Pressable>
              );
            })}
          </View>

          {/* Start Learning CTA */}
          <Pressable
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
            onPress={handleStartLearning}
            accessibilityRole="button"
            accessibilityLabel="Start Learning"
          >
            <Text style={styles.primaryButtonText}>Start Learning</Text>
            <Ionicons name="sparkles" size={18} color={colors.text.inverse} />
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepPill: {
    borderBottomWidth: 2,
    borderBottomColor: colors.brand.primary,
    paddingBottom: 4,
  },
  stepPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.brand.primary,
  },
  topBarSpacer: { width: 38 },
  nameCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameInputBlock: { flex: 1 },
  inputLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.text.secondary,
    marginBottom: 2,
  },
  nameInput: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text.primary,
    paddingVertical: 4,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '500',
    marginTop: spacing.xs,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  sectionMarginTop: {
    marginTop: spacing.xl,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
  },
  sectionMeta: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  sectionHelper: {
    fontSize: 12,
    color: colors.text.secondary,
    marginTop: 4,
    marginBottom: spacing.md,
    lineHeight: 17,
  },
  classGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  classChip: {
    width: '23%',
    paddingVertical: 10,
    borderRadius: radii.md,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    alignItems: 'center',
  },
  classChipActive: {
    backgroundColor: colors.brand.primary,
    borderColor: colors.brand.primary,
  },
  classChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.primary,
  },
  classChipTextActive: {
    color: colors.text.inverse,
  },
  boardRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  boardCard: {
    flex: 1,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  boardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
  },
  boardSub: {
    fontSize: 11,
    color: colors.text.secondary,
    marginTop: 2,
  },
  langRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  langCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  langTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
  },
  cardActive: {
    borderColor: colors.brand.primary,
    backgroundColor: colors.surface.tint,
  },
  textActive: {
    color: colors.brand.primary,
  },
  primaryButton: {
    backgroundColor: colors.brand.primary,
    borderRadius: radii.pill,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.xxl,
  },
  primaryButtonText: {
    color: colors.text.inverse,
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.9,
  },
});
