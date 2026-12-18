import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../src/theme/tokens';

const SUBJECTS = [
  { id: 'maths', name: 'Maths', chapters: '4/12 Ch.', icon: 'calculator-outline' as const, bg: '#DBEAFE', fg: '#1D4ED8' },
  { id: 'science', name: 'Science', chapters: '3/10 Ch.', icon: 'flask-outline' as const, bg: '#DCFCE7', fg: '#15803D' },
  { id: 'english', name: 'English', chapters: '5/10 Ch.', icon: 'book-outline' as const, bg: '#FEF3C7', fg: '#B45309' },
  { id: 'social', name: 'Social Sci.', chapters: '2/12 Ch.', icon: 'globe-outline' as const, bg: '#EDE9FE', fg: '#6D28D9' },
];

export default function HomeDashboardScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Greeting Bar */}
        <View style={styles.header}>
          <View style={styles.userRow}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={20} color={colors.brand.primary} />
            </View>
            <View>
              <Text style={styles.greeting}>Good morning, Aarav</Text>
              <Text style={styles.userMeta}>Class 6 • CBSE • English</Text>
            </View>
          </View>

          <View style={styles.headerActions}>
            <View style={styles.pointsPill}>
              <Ionicons name="star" size={13} color={colors.brand.accentGoldDark} />
              <Text style={styles.pointsText}>1,240</Text>
            </View>
            <Pressable style={styles.bellButton} accessibilityLabel="Notifications">
              <Ionicons name="notifications-outline" size={18} color={colors.text.primary} />
            </Pressable>
          </View>
        </View>

        {/* Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroLeft}>
            <View style={styles.goalPill}>
              <Text style={styles.goalPillText}>Daily Goal: 30/45 min</Text>
            </View>
            <Text style={styles.heroTitle}>Ready to level up?</Text>
            <Pressable style={styles.heroCta} onPress={() => router.push('/(tabs)/learn')}>
              <Text style={styles.heroCtaText}>Watch Next Lesson</Text>
              <Ionicons name="arrow-forward" size={14} color={colors.brand.primary} />
            </Pressable>
          </View>
          <View style={styles.progressRing}>
            <Text style={styles.progressRingText}>67%</Text>
          </View>
        </View>

        {/* 3 Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="flame" size={18} color="#F59E0B" />
            <Text style={styles.statValue}>7 Days</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="checkmark-done-circle" size={18} color="#10B981" />
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Chapters</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trending-up" size={18} color={colors.brand.gradientEnd} />
            <Text style={styles.statValue}>42%</Text>
            <Text style={styles.statLabel}>Syllabus</Text>
          </View>
        </View>

        {/* Continue Learning */}
        <Text style={styles.sectionTitle}>Continue Learning</Text>
        <View style={styles.continueCard}>
          <View style={styles.continueTop}>
            <View style={styles.continueIcon}>
              <Ionicons name="calculator" size={20} color="#1D4ED8" />
            </View>
            <View style={styles.continueInfo}>
              <Text style={styles.continueMeta}>Mathematics • Ch. 2</Text>
              <Text style={styles.continueTitle}>Whole Numbers</Text>
            </View>
            <Text style={styles.continuePct}>65%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '65%' }]} />
          </View>
          <Pressable style={styles.resumeButton} onPress={() => router.push('/(tabs)/learn')}>
            <Ionicons name="play" size={14} color={colors.text.inverse} />
            <Text style={styles.resumeButtonText}>Resume Learning</Text>
          </Pressable>
        </View>

        {/* My Subjects */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Subjects</Text>
          <Pressable onPress={() => router.push('/(tabs)/learn')}>
            <Text style={styles.viewAll}>View All</Text>
          </Pressable>
        </View>
        <View style={styles.subjectsGrid}>
          {SUBJECTS.map((subj) => (
            <Pressable
              key={subj.id}
              style={styles.subjectCard}
              onPress={() => router.push('/(tabs)/learn')}
            >
              <View style={[styles.subjectIcon, { backgroundColor: subj.bg }]}>
                <Ionicons name={subj.icon} size={18} color={subj.fg} />
              </View>
              <View>
                <Text style={styles.subjectName}>{subj.name}</Text>
                <Text style={styles.subjectChapters}>{subj.chapters}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Daily Challenge */}
        <View style={styles.challengeCard}>
          <View style={styles.challengeIcon}>
            <Ionicons name="trophy" size={18} color="#B45309" />
          </View>
          <View style={styles.challengeTextBlock}>
            <Text style={styles.challengeTitle}>Daily Challenge</Text>
            <Text style={styles.challengeSub}>Finish 1 video lesson for +15 bonus pts</Text>
          </View>
          <View style={styles.challengeBadge}>
            <Text style={styles.challengeBadgeText}>0/1</Text>
          </View>
        </View>

        {/* Featured Rewards */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Rewards</Text>
          <Pressable onPress={() => router.push('/(tabs)/rewards')}>
            <Text style={styles.viewAll}>More</Text>
          </Pressable>
        </View>
        <View style={styles.rewardsRow}>
          <Pressable style={styles.rewardCard} onPress={() => router.push('/(tabs)/rewards')}>
            <View style={styles.rewardImagePlaceholder}>
              <Ionicons name="construct-outline" size={28} color={colors.brand.primary} />
            </View>
            <Text style={styles.rewardName}>Geometry Box</Text>
            <Text style={styles.rewardPts}>480 pts</Text>
          </Pressable>
          <Pressable style={styles.rewardCard} onPress={() => router.push('/(tabs)/rewards')}>
            <View style={styles.rewardImagePlaceholder}>
              <Ionicons name="library-outline" size={28} color={colors.brand.primary} />
            </View>
            <Text style={styles.rewardName}>Storybook Set</Text>
            <Text style={styles.rewardPts}>700 pts</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.background },
  scrollContent: { padding: spacing.lg, gap: spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: { fontSize: 15, fontWeight: '700', color: colors.text.primary },
  userMeta: { fontSize: 11, color: colors.text.secondary },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  pointsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },
  pointsText: { fontSize: 12, fontWeight: '700', color: '#92400E' },
  bellButton: {
    width: 34,
    height: 34,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  heroCard: {
    backgroundColor: colors.brand.primary,
    borderRadius: radii.xl,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroLeft: { flex: 1, gap: spacing.sm },
  goalPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  goalPillText: { color: colors.text.inverse, fontSize: 11, fontWeight: '600' },
  heroTitle: { color: colors.text.inverse, fontSize: 20, fontWeight: '800' },
  heroCta: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  heroCtaText: { color: colors.brand.primary, fontSize: 12, fontWeight: '700' },
  progressRing: {
    width: 68,
    height: 68,
    borderRadius: radii.pill,
    borderWidth: 5,
    borderColor: colors.brand.accentGold,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.md,
  },
  progressRingText: { color: colors.text.inverse, fontSize: 15, fontWeight: '800' },
  statsRow: { flexDirection: 'row', gap: spacing.sm },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface.card,
    borderRadius: radii.md,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: 2,
  },
  statValue: { fontSize: 15, fontWeight: '800', color: colors.text.primary },
  statLabel: { fontSize: 11, color: colors.text.secondary },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.text.primary },
  viewAll: { fontSize: 12, fontWeight: '600', color: colors.brand.primary },
  continueCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.sm,
  },
  continueTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  continueIcon: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueInfo: { flex: 1 },
  continueMeta: { fontSize: 11, color: colors.text.secondary },
  continueTitle: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  continuePct: { fontSize: 12, fontWeight: '700', color: colors.brand.primary },
  progressTrack: {
    height: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.border.subtle,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: colors.brand.gradientEnd, borderRadius: radii.pill },
  resumeButton: {
    backgroundColor: colors.brand.gradientEnd,
    borderRadius: radii.pill,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  resumeButtonText: { color: colors.text.inverse, fontSize: 13, fontWeight: '700' },
  subjectsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  subjectCard: {
    width: '48.5%',
    backgroundColor: colors.surface.card,
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  subjectIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subjectName: { fontSize: 13, fontWeight: '700', color: colors.text.primary },
  subjectChapters: { fontSize: 11, color: colors.text.secondary },
  challengeCard: {
    backgroundColor: '#FFFBEB',
    borderRadius: radii.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  challengeIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  challengeTextBlock: { flex: 1 },
  challengeTitle: { fontSize: 13, fontWeight: '700', color: colors.text.primary },
  challengeSub: { fontSize: 11, color: colors.text.secondary },
  challengeBadge: {
    backgroundColor: colors.surface.card,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  challengeBadgeText: { fontSize: 11, fontWeight: '700', color: '#B45309' },
  rewardsRow: { flexDirection: 'row', gap: spacing.sm },
  rewardCard: {
    flex: 1,
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: 6,
  },
  rewardImagePlaceholder: {
    height: 84,
    borderRadius: radii.md,
    backgroundColor: colors.surface.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rewardName: { fontSize: 13, fontWeight: '700', color: colors.text.primary },
  rewardPts: { fontSize: 12, fontWeight: '600', color: colors.brand.primary },
});
