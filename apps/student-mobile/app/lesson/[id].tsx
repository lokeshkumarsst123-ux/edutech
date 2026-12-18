import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../src/theme/tokens';

const TAKEAWAYS = [
  'Whole numbers start from 0 (0, 1, 2, 3...) and have no largest number.',
  'Every whole number except 0 has a predecessor (n - 1).',
  'Addition moves right on the number line; subtraction moves left.',
];

export default function VideoLessonScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.iconBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerMeta}>Class 6 Maths • Ch. {id ?? '2'}</Text>
          <Text style={styles.headerTitle}>Whole Numbers</Text>
        </View>
        <Pressable style={styles.iconBtn}>
          <Ionicons name="bookmark-outline" size={18} color={colors.text.primary} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Video Player Area */}
        <View style={styles.videoBox}>
          <View style={styles.videoTopRow}>
            <View style={styles.lessonPill}>
              <Text style={styles.lessonPillText}>Lesson 2 of 3</Text>
            </View>
            <View style={styles.lessonPill}>
              <Text style={styles.lessonPillText}>14:20</Text>
            </View>
          </View>
          <Pressable style={styles.playCircle}>
            <Ionicons name="play" size={28} color={colors.text.inverse} />
          </Pressable>
          <View style={styles.videoProgressTrack}>
            <View style={styles.videoProgressFill} />
          </View>
        </View>

        {/* Lesson Title */}
        <View style={styles.titleRow}>
          <View style={styles.titleLeft}>
            <Text style={styles.lessonTitle}>Properties on Number Line</Text>
            <Text style={styles.teacherMeta}>Ms. Priya Sharma • 14 min</Text>
          </View>
          <View style={styles.progressBadge}>
            <Text style={styles.progressBadgeText}>65% Complete</Text>
          </View>
        </View>

        {/* Chapter Test Locked Banner */}
        <View style={styles.lockedBanner}>
          <Ionicons name="lock-closed" size={16} color="#B45309" />
          <View style={styles.lockedTextBlock}>
            <Text style={styles.lockedTitle}>Chapter Test Locked</Text>
            <Text style={styles.lockedSub}>
              Finish watching the full lesson to unlock the 20-question test. Skipping ahead does not count.
            </Text>
          </View>
        </View>

        {/* Key Takeaways */}
        <View style={styles.takeawaysCard}>
          <Text style={styles.cardHeading}>Key Takeaways</Text>
          {TAKEAWAYS.map((item, idx) => (
            <View key={idx} style={styles.takeawayRow}>
              <Ionicons name="checkmark-circle" size={16} color="#16A34A" />
              <Text style={styles.takeawayText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Notes & Quick Check */}
        <View style={styles.actionsRow}>
          <Pressable style={styles.actionCard}>
            <Ionicons name="document-text-outline" size={20} color={colors.brand.primary} />
            <View>
              <Text style={styles.actionTitle}>Lesson Notes</Text>
              <Text style={styles.actionSub}>PDF • 1.2 MB</Text>
            </View>
          </Pressable>
          <Pressable style={styles.actionCard}>
            <Ionicons name="help-circle-outline" size={20} color={colors.brand.gradientEnd} />
            <View>
              <Text style={styles.actionTitle}>Quick Check</Text>
              <Text style={styles.actionSub}>3 min practice</Text>
            </View>
          </Pressable>
        </View>

        {/* Start Chapter Test CTA */}
        <Pressable style={styles.testButton} onPress={() => router.push(`/test/${id ?? '2'}`)}>
          <Ionicons name="clipboard-outline" size={18} color={colors.text.inverse} />
          <Text style={styles.testButtonText}>Start Chapter Test</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.background },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, gap: spacing.sm },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerMeta: { fontSize: 11, color: colors.text.secondary },
  headerTitle: { fontSize: 15, fontWeight: '700', color: colors.text.primary },
  scrollContent: { padding: spacing.lg, gap: spacing.md },
  videoBox: {
    height: 200,
    borderRadius: radii.lg,
    backgroundColor: '#1E1B4B',
    padding: spacing.md,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  videoTopRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-between' },
  lessonPill: { backgroundColor: 'rgba(0,0,0,0.45)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radii.pill },
  lessonPillText: { color: colors.text.inverse, fontSize: 11, fontWeight: '600' },
  playCircle: {
    width: 56,
    height: 56,
    borderRadius: radii.pill,
    backgroundColor: colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoProgressTrack: { width: '100%', height: 4, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: radii.pill },
  videoProgressFill: { width: '65%', height: '100%', backgroundColor: colors.brand.accentGold, borderRadius: radii.pill },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  titleLeft: { flex: 1 },
  lessonTitle: { fontSize: 16, fontWeight: '800', color: colors.text.primary },
  teacherMeta: { fontSize: 12, color: colors.text.secondary, marginTop: 2 },
  progressBadge: { backgroundColor: colors.surface.tint, paddingHorizontal: 10, paddingVertical: 5, borderRadius: radii.pill },
  progressBadgeText: { fontSize: 11, fontWeight: '700', color: colors.brand.primary },
  lockedBanner: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: radii.md,
    padding: spacing.md,
  },
  lockedTextBlock: { flex: 1 },
  lockedTitle: { fontSize: 13, fontWeight: '700', color: '#92400E' },
  lockedSub: { fontSize: 11, color: '#B45309', marginTop: 2, lineHeight: 16 },
  takeawaysCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.sm,
  },
  cardHeading: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  takeawayRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  takeawayText: { flex: 1, fontSize: 12, color: colors.text.secondary, lineHeight: 18 },
  actionsRow: { flexDirection: 'row', gap: spacing.sm },
  actionCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.md,
    padding: spacing.md,
  },
  actionTitle: { fontSize: 13, fontWeight: '700', color: colors.text.primary },
  actionSub: { fontSize: 11, color: colors.text.secondary },
  testButton: {
    backgroundColor: colors.brand.primary,
    borderRadius: radii.pill,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  testButtonText: { color: colors.text.inverse, fontSize: 15, fontWeight: '700' },
});
