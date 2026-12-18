import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../src/theme/tokens';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.brandIcon}>
              <Ionicons name="book" size={18} color={colors.text.inverse} />
            </View>
            <View>
              <Text style={styles.brandName}>EduSpark</Text>
              <Text style={styles.brandSub}>Learn. Achieve. Earn.</Text>
            </View>
          </View>

          <View style={styles.classPill}>
            <Text style={styles.classPillText}>Classes 5–12</Text>
          </View>
        </View>

        {/* Illustration Placeholder */}
        <View style={styles.illustrationCard}>
          <View style={styles.illustrationBadge}>
            <Ionicons name="rocket" size={56} color={colors.brand.gradientEnd} />
          </View>
          <Text style={styles.illustrationCaption}>Interactive Learning</Text>
        </View>

        {/* Feature Pills */}
        <View style={styles.pillsRow}>
          <View style={[styles.featurePill, styles.pillBlue]}>
            <Ionicons name="play-circle" size={14} color="#1D4ED8" />
            <Text style={[styles.featurePillText, { color: '#1D4ED8' }]}>Video Lessons</Text>
          </View>
          <View style={[styles.featurePill, styles.pillGreen]}>
            <Ionicons name="checkmark-circle" size={14} color="#15803D" />
            <Text style={[styles.featurePillText, { color: '#15803D' }]}>Chapter Tests</Text>
          </View>
          <View style={[styles.featurePill, styles.pillGold]}>
            <Ionicons name="trophy" size={14} color="#B45309" />
            <Text style={[styles.featurePillText, { color: '#B45309' }]}>Earn Rewards</Text>
          </View>
        </View>

        {/* Headline & Subtitle */}
        <View style={styles.copyBlock}>
          <Text style={styles.headline}>Your Learning{'\n'}Journey Starts Here</Text>
          <Text style={styles.subtitle}>
            Watch lessons, master chapters, and earn rewards as you learn.
          </Text>
        </View>

        {/* Actions */}
        <View style={styles.actionsBlock}>
          <Pressable
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
            onPress={() => router.push('/phone-auth')}
            accessibilityRole="button"
            accessibilityLabel="Get Started"
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
            <Ionicons name="arrow-forward" size={18} color={colors.text.inverse} />
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
            onPress={() => router.push('/phone-auth')}
            accessibilityRole="button"
            accessibilityLabel="I Already Have an Account"
          >
            <Text style={styles.secondaryButtonText}>I Already Have an Account</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  brandIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text.primary,
  },
  brandSub: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  classPill: {
    backgroundColor: colors.surface.tint,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radii.pill,
  },
  classPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.brand.primary,
  },
  illustrationCard: {
    height: 220,
    borderRadius: radii.xl,
    backgroundColor: '#EAE6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.xl,
    gap: spacing.sm,
  },
  illustrationBadge: {
    width: 96,
    height: 96,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationCaption: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.brand.primary,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  featurePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radii.pill,
  },
  pillBlue: {
    backgroundColor: '#DBEAFE',
  },
  pillGreen: {
    backgroundColor: '#DCFCE7',
  },
  pillGold: {
    backgroundColor: '#FEF3C7',
  },
  featurePillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  copyBlock: {
    alignItems: 'center',
    marginVertical: spacing.xl,
    gap: spacing.sm,
  },
  headline: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text.primary,
    textAlign: 'center',
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: spacing.sm,
  },
  actionsBlock: {
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  primaryButton: {
    backgroundColor: colors.brand.primary,
    borderRadius: radii.pill,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  primaryButtonText: {
    color: colors.text.inverse,
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.pill,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: colors.text.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.9,
  },
});
