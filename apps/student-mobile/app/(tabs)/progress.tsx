import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../src/theme/tokens';

const ACHIEVEMENTS = [
  { title: 'First Chapter', unlocked: true, icon: 'flag' as const, bg: '#DCFCE7', fg: '#15803D' },
  { title: '7-Day Streak', unlocked: true, icon: 'flame' as const, bg: '#FEF3C7', fg: '#B45309' },
  { title: '90%+ Scorer', unlocked: true, icon: 'ribbon' as const, bg: '#DBEAFE', fg: '#1D4ED8' },
  { title: '100% Lesson', unlocked: false, icon: 'lock-closed' as const, bg: '#F3F4F6', fg: '#9CA3AF' },
  { title: 'Maths Master', unlocked: false, icon: 'lock-closed' as const, bg: '#F3F4F6', fg: '#9CA3AF' },
  { title: '10 Chapters', unlocked: false, icon: 'lock-closed' as const, bg: '#F3F4F6', fg: '#9CA3AF' },
];

const LEADERBOARD = [
  { rank: 1, name: 'Ananya_K', pts: '1,420 pts', isMe: false },
  { rank: 2, name: 'Aarav_Sh (You)', pts: '1,240 pts', isMe: true },
  { rank: 3, name: 'Rohan_M', pts: '1,110 pts', isMe: false },
];

export default function MyProgressScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>My Progress</Text>
            <Text style={styles.subtitle}>Class 6 • CBSE Analytics</Text>
          </View>
          <View style={styles.streakPill}>
            <Ionicons name="flame" size={14} color="#B45309" />
            <Text style={styles.streakText}>7-Day Streak</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={[styles.statVal, { color: colors.brand.primary }]}>42%</Text>
            <Text style={styles.statLbl}>Syllabus</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statVal, { color: '#16A34A' }]}>84%</Text>
            <Text style={styles.statLbl}>Avg. Score</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statVal, { color: colors.brand.gradientEnd }]}>6h 40m</Text>
            <Text style={styles.statLbl}>Study Time</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Achievements</Text>
        <View style={styles.achGrid}>
          {ACHIEVEMENTS.map((ach, idx) => (
            <View key={idx} style={styles.achCard}>
              <View style={[styles.achIcon, { backgroundColor: ach.bg }]}>
                <Ionicons name={ach.icon} size={18} color={ach.fg} />
              </View>
              <Text style={styles.achTitle}>{ach.title}</Text>
            </View>
          ))}
        </View>

        <View style={styles.leaderCard}>
          <View style={styles.leaderHeader}>
            <Text style={styles.sectionTitle}>Weekly Leaderboard</Text>
            <Text style={styles.leaderScope}>Class 6</Text>
          </View>
          {LEADERBOARD.map((row) => (
            <View key={row.rank} style={[styles.leaderRow, row.isMe && styles.leaderRowMe]}>
              <Text style={styles.leaderName}>
                {row.rank}. {row.name}
              </Text>
              <Text style={styles.leaderPts}>{row.pts}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.background },
  scrollContent: { padding: spacing.lg, gap: spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.text.primary },
  subtitle: { fontSize: 12, color: colors.text.secondary },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },
  streakText: { fontSize: 12, fontWeight: '700', color: '#92400E' },
  statsRow: { flexDirection: 'row', gap: spacing.sm },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface.card,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: 2,
  },
  statVal: { fontSize: 16, fontWeight: '800' },
  statLbl: { fontSize: 11, color: colors.text.secondary },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.text.primary },
  achGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  achCard: {
    width: '31.5%',
    backgroundColor: colors.surface.card,
    borderRadius: radii.md,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.xs,
  },
  achIcon: { width: 36, height: 36, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
  achTitle: { fontSize: 11, fontWeight: '600', color: colors.text.primary, textAlign: 'center' },
  leaderCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.sm,
  },
  leaderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  leaderScope: { fontSize: 11, color: colors.text.secondary },
  leaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radii.md,
    backgroundColor: colors.surface.background,
  },
  leaderRowMe: {
    backgroundColor: colors.surface.tint,
    borderWidth: 1,
    borderColor: colors.brand.primary,
  },
  leaderName: { fontSize: 13, fontWeight: '700', color: colors.text.primary },
  leaderPts: { fontSize: 13, fontWeight: '700', color: colors.brand.primary },
});
