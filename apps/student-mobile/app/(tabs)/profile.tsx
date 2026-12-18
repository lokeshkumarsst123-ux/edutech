import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../src/theme/tokens';

export default function ProfileSettingsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
          <Pressable style={styles.editPill} onPress={() => router.push('/onboarding-profile')}>
            <Text style={styles.editPillText}>Edit Class</Text>
          </Pressable>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={28} color={colors.brand.primary} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Aarav Sharma</Text>
            <Text style={styles.meta}>Class 6 • CBSE • English</Text>
            <View style={styles.ptsBadge}>
              <Text style={styles.ptsText}>1,240 pts</Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <Pressable style={styles.menuRow} onPress={() => router.push('/orders')}>
          <Ionicons name="car-outline" size={20} color={colors.brand.primary} />
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>My Orders & Shipping</Text>
            <Text style={styles.menuSub}>1 active shipment (#EDU-4092)</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.text.secondary} />
        </Pressable>

        <Pressable style={styles.menuRow} onPress={() => router.push('/(tabs)/progress')}>
          <Ionicons name="trophy-outline" size={20} color="#B45309" />
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Achievements & Badges</Text>
            <Text style={styles.menuSub}>3 of 6 unlocked</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.text.secondary} />
        </Pressable>

        {/* Parent / Guardian Card */}
        <View style={styles.guardianCard}>
          <View style={styles.guardianTop}>
            <View style={styles.guardianTitleRow}>
              <Ionicons name="people-outline" size={18} color={colors.brand.primary} />
              <Text style={styles.guardianTitle}>Parent / Guardian</Text>
            </View>
            <View style={styles.verifiedPill}>
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          </View>
          <Text style={styles.guardianSub}>
            Weekly progress reports & high-value reward approvals (1,000+ pts) are enabled.
          </Text>
        </View>

        <View style={styles.menuRow}>
          <Text style={styles.menuTitle}>Leaderboard Privacy</Text>
          <Text style={styles.privacyValue}>First Initial Only</Text>
        </View>

        <Pressable style={styles.menuRow}>
          <Text style={styles.menuTitle}>Help & Support</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.text.secondary} />
        </Pressable>

        <Pressable style={styles.logoutBtn} onPress={() => router.replace('/')}>
          <Ionicons name="log-out-outline" size={18} color="#DC2626" />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.background },
  scrollContent: { padding: spacing.lg, gap: spacing.md },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.text.primary },
  editPill: {
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
  },
  editPillText: { fontSize: 12, fontWeight: '700', color: colors.brand.primary },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.tint,
    borderWidth: 2,
    borderColor: colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: { flex: 1, gap: 3 },
  name: { fontSize: 17, fontWeight: '800', color: colors.text.primary },
  meta: { fontSize: 12, color: colors.text.secondary },
  ptsBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radii.pill,
    marginTop: 2,
  },
  ptsText: { fontSize: 11, fontWeight: '700', color: '#92400E' },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  menuInfo: { flex: 1 },
  menuTitle: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  menuSub: { fontSize: 11, color: colors.text.secondary, marginTop: 2 },
  guardianCard: {
    backgroundColor: colors.surface.tint,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.xs,
  },
  guardianTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  guardianTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  guardianTitle: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  verifiedPill: { backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 2, borderRadius: radii.pill },
  verifiedText: { fontSize: 11, fontWeight: '700', color: '#15803D' },
  guardianSub: { fontSize: 12, color: colors.text.secondary, lineHeight: 17 },
  privacyValue: { fontSize: 12, fontWeight: '600', color: colors.brand.primary },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: '#FEE2E2',
    borderRadius: radii.pill,
    paddingVertical: 14,
    marginTop: spacing.xs,
  },
  logoutText: { fontSize: 14, fontWeight: '700', color: '#DC2626' },
});
