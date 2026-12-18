import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../src/theme/tokens';

export default function TestResultScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable style={styles.homeBtn} onPress={() => router.replace('/(tabs)')}>
            <Ionicons name="home-outline" size={18} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>Ch. 2: Whole Numbers</Text>
          <View style={styles.passPill}>
            <Text style={styles.passPillText}>Passed (60%+)</Text>
          </View>
        </View>

        {/* Score Hero */}
        <View style={styles.heroCard}>
          <Text style={styles.heroBanner}>🏆 Passed! Great job, Aarav</Text>
          <View style={styles.scoreRing}>
            <Text style={styles.scoreBig}>16/20</Text>
            <Text style={styles.scoreAcc}>80% Accuracy</Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>16</Text>
              <Text style={styles.statLbl}>Correct</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>4</Text>
              <Text style={styles.statLbl}>Incorrect</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>08:30</Text>
              <Text style={styles.statLbl}>Time</Text>
            </View>
          </View>
        </View>

        {/* Points Earned */}
        <View style={styles.pointsCard}>
          <View style={styles.pointsIcon}>
            <Ionicons name="star" size={18} color="#B45309" />
          </View>
          <View style={styles.pointsInfo}>
            <Text style={styles.pointsTitle}>+25 Points Earned!</Text>
            <Text style={styles.pointsSub}>New Balance: 1,240 pts</Text>
          </View>
          <View style={styles.bonusPill}>
            <Text style={styles.bonusText}>Bonus</Text>
          </View>
        </View>

        {/* Unlocked Chapter */}
        <View style={styles.unlockCard}>
          <View style={styles.unlockIcon}>
            <Ionicons name="lock-open" size={18} color="#15803D" />
          </View>
          <View style={styles.pointsInfo}>
            <Text style={styles.unlockLabel}>Next Chapter Unlocked</Text>
            <Text style={styles.unlockTitle}>Ch. 3: Playing with Numbers</Text>
          </View>
        </View>

        <Pressable style={styles.primaryBtn} onPress={() => router.replace('/subject/maths')}>
          <Text style={styles.primaryBtnText}>Continue to Next Chapter →</Text>
        </Pressable>
        <Pressable style={styles.secondaryBtn} onPress={() => router.back()}>
          <Text style={styles.secondaryBtnText}>Review Answers</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.background },
  scrollContent: { padding: spacing.lg, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  homeBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  passPill: { backgroundColor: colors.surface.tint, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radii.pill },
  passPillText: { fontSize: 11, fontWeight: '700', color: colors.brand.primary },
  heroCard: {
    backgroundColor: colors.brand.primary,
    borderRadius: radii.xl,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.lg,
  },
  heroBanner: { color: colors.brand.accentGold, fontSize: 14, fontWeight: '700' },
  scoreRing: {
    width: 110,
    height: 110,
    borderRadius: radii.pill,
    borderWidth: 6,
    borderColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreBig: { color: colors.text.inverse, fontSize: 22, fontWeight: '800' },
  scoreAcc: { color: colors.text.inverseMuted, fontSize: 11 },
  statsRow: { flexDirection: 'row', width: '100%', gap: spacing.sm },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  statNum: { color: colors.text.inverse, fontSize: 15, fontWeight: '800' },
  statLbl: { color: colors.text.inverseMuted, fontSize: 11 },
  pointsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: radii.lg,
    padding: spacing.md,
  },
  pointsIcon: { width: 38, height: 38, borderRadius: radii.pill, backgroundColor: '#FEF3C7', alignItems: 'center', justifyContent: 'center' },
  pointsInfo: { flex: 1 },
  pointsTitle: { fontSize: 14, fontWeight: '800', color: '#92400E' },
  pointsSub: { fontSize: 12, color: '#B45309' },
  bonusPill: { backgroundColor: colors.surface.card, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radii.pill },
  bonusText: { fontSize: 11, fontWeight: '700', color: '#92400E' },
  unlockCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: radii.lg,
    padding: spacing.md,
  },
  unlockIcon: { width: 38, height: 38, borderRadius: radii.pill, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center' },
  unlockLabel: { fontSize: 11, fontWeight: '600', color: '#15803D' },
  unlockTitle: { fontSize: 14, fontWeight: '800', color: '#065F46' },
  primaryBtn: { backgroundColor: colors.brand.primary, borderRadius: radii.pill, paddingVertical: 15, alignItems: 'center', marginTop: spacing.sm },
  primaryBtnText: { color: colors.text.inverse, fontSize: 15, fontWeight: '700' },
  secondaryBtn: {
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.pill,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryBtnText: { color: colors.text.primary, fontSize: 14, fontWeight: '600' },
});
