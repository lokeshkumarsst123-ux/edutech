import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../src/theme/tokens';

const CHAPTERS = [
  { id: '1', num: 'Chapter 1', title: 'Knowing Our Numbers', desc: 'Comparing numbers, Indian & International place value, and estimation.', status: 'done', badge: '100%', meta: '18 min • Video Done • Test Passed' },
  { id: '2', num: 'Chapter 2', title: 'Whole Numbers', desc: 'Whole numbers, number line, properties of whole numbers.', status: 'in_progress', badge: 'In Progress', meta: '15 min • 2/3 watched', pct: 65 },
  { id: '3', num: 'Chapter 3', title: 'Playing with Numbers', desc: 'Factors, multiples, prime & composite numbers, HCF, and LCM.', status: 'available', badge: 'Available', meta: '20 min • Unlocks after Ch. 2' },
  { id: '4', num: 'Chapter 4', title: 'Basic Geometrical Ideas', desc: 'Pass Chapter 3 test with 60% or higher to unlock this chapter.', status: 'locked', badge: 'Locked', meta: '' },
];

export default function SubjectChaptersScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
          </Pressable>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>{id === 'science' ? 'Science' : 'Mathematics'}</Text>
            <Text style={styles.headerSub}>Class 6 • CBSE • 12 Chapters</Text>
          </View>
          <View style={styles.headerPill}>
            <Text style={styles.headerPillText}>1/4 Done</Text>
          </View>
        </View>

        {/* Curriculum Progress */}
        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <Text style={styles.progressLabel}>Curriculum Progress</Text>
            <Text style={styles.progressPct}>25%</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.fill, { width: '25%' }]} />
          </View>
          <Text style={styles.progressHelper}>
            Complete video lessons and pass the 20-question test (60%+) to unlock the next chapter.
          </Text>
        </View>

        {/* Chapters */}
        {CHAPTERS.map((ch) => {
          const isInProgress = ch.status === 'in_progress';
          const isLocked = ch.status === 'locked';
          return (
            <Pressable
              key={ch.id}
              disabled={isLocked}
              style={[
                styles.chapterCard,
                isInProgress && styles.chapterCardActive,
                isLocked && styles.chapterCardLocked,
              ]}
              onPress={() => router.push(`/lesson/${ch.id}`)}
            >
              <View style={styles.chapterTop}>
                <Text style={styles.chapterNum}>{ch.num}</Text>
                <View
                  style={[
                    styles.statusBadge,
                    ch.status === 'done' && { backgroundColor: '#DCFCE7' },
                    isInProgress && { backgroundColor: '#FEF3C7' },
                    ch.status === 'available' && { backgroundColor: '#DBEAFE' },
                    isLocked && { backgroundColor: '#F3F4F6' },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusBadgeText,
                      ch.status === 'done' && { color: '#15803D' },
                      isInProgress && { color: '#B45309' },
                      ch.status === 'available' && { color: '#1D4ED8' },
                      isLocked && { color: colors.text.secondary },
                    ]}
                  >
                    {ch.badge}
                  </Text>
                </View>
              </View>

              <Text style={styles.chapterTitle}>{ch.title}</Text>
              <Text style={styles.chapterDesc}>{ch.desc}</Text>

              {ch.pct !== undefined && (
                <View style={styles.track}>
                  <View style={[styles.fill, { width: `${ch.pct}%` }]} />
                </View>
              )}

              {!!ch.meta && (
                <View style={styles.chapterFooter}>
                  <Text style={styles.chapterMeta}>{ch.meta}</Text>
                  {isInProgress && <Text style={styles.resumeLink}>Resume →</Text>}
                </View>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.background },
  scrollContent: { padding: spacing.lg, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInfo: { flex: 1 },
  headerTitle: { fontSize: 17, fontWeight: '800', color: colors.text.primary },
  headerSub: { fontSize: 11, color: colors.text.secondary },
  headerPill: { backgroundColor: '#DCFCE7', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radii.pill },
  headerPillText: { fontSize: 11, fontWeight: '700', color: '#15803D' },
  progressCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.sm,
  },
  progressTop: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { fontSize: 13, fontWeight: '700', color: colors.text.primary },
  progressPct: { fontSize: 13, fontWeight: '700', color: colors.brand.primary },
  track: { height: 6, borderRadius: radii.pill, backgroundColor: colors.border.subtle, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.brand.gradientEnd, borderRadius: radii.pill },
  progressHelper: { fontSize: 11, color: colors.text.secondary, lineHeight: 16 },
  chapterCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.xs,
  },
  chapterCardActive: { borderColor: colors.brand.gradientEnd, borderWidth: 1.5 },
  chapterCardLocked: { opacity: 0.65 },
  chapterTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chapterNum: { fontSize: 12, fontWeight: '700', color: colors.brand.primary },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radii.pill },
  statusBadgeText: { fontSize: 11, fontWeight: '700' },
  chapterTitle: { fontSize: 16, fontWeight: '800', color: colors.text.primary },
  chapterDesc: { fontSize: 12, color: colors.text.secondary, lineHeight: 17 },
  chapterFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.xs },
  chapterMeta: { fontSize: 11, color: colors.text.secondary },
  resumeLink: { fontSize: 12, fontWeight: '700', color: colors.brand.primary },
});
