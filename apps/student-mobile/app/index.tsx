import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../src/theme/tokens';

export default function SplashScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={[
        colors.brand.gradientStart,
        colors.brand.gradientMid,
        colors.brand.gradientEnd,
      ]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Top Class Range Pill */}
        <View style={styles.topPill}>
          <View style={styles.goldDot} />
          <Text style={styles.topPillText}>For Classes 5 to 12</Text>
        </View>

        {/* Center Brand Block */}
        <View style={styles.centerBlock}>
          <View style={styles.logoCardWrapper}>
            <View style={styles.logoCard}>
              <Ionicons name="book" size={38} color={colors.brand.primary} />
            </View>
            <View style={styles.sparkBadge}>
              <Ionicons name="sparkles" size={14} color={colors.brand.primary} />
            </View>
          </View>

          <Text style={styles.brandTitle}>EduSpark</Text>
          <Text style={styles.brandTagline}>Learn. Achieve. Earn.</Text>

          <View style={styles.featuresRow}>
            <View style={styles.featureItem}>
              <Ionicons name="play-circle-outline" size={14} color={colors.text.inverseMuted} />
              <Text style={styles.featureText}>Videos</Text>
            </View>
            <Text style={styles.featureDot}>•</Text>
            <View style={styles.featureItem}>
              <Ionicons name="document-text-outline" size={14} color={colors.text.inverseMuted} />
              <Text style={styles.featureText}>Mock Tests</Text>
            </View>
            <Text style={styles.featureDot}>•</Text>
            <View style={styles.featureItem}>
              <Ionicons name="trophy-outline" size={14} color={colors.text.inverseMuted} />
              <Text style={styles.featureText}>Rewards</Text>
            </View>
          </View>
        </View>

        {/* Bottom CTA & Boards */}
        <View style={styles.bottomBlock}>
          <Pressable
            style={({ pressed }) => [styles.ctaButton, pressed && styles.ctaButtonPressed]}
            onPress={() => router.push('/welcome')}
            accessibilityRole="button"
            accessibilityLabel="Enter EduSpark"
          >
            <Text style={styles.ctaText}>Enter EduSpark</Text>
            <Ionicons name="arrow-forward" size={18} color={colors.brand.primary} />
          </Pressable>

          <Text style={styles.boardsText}>CBSE • ICSE • State Boards</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
  },
  topPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface.pillDark,
    borderWidth: 1,
    borderColor: colors.border.glass,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    marginTop: spacing.sm,
  },
  goldDot: {
    width: 8,
    height: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.brand.accentGold,
  },
  topPillText: {
    color: colors.text.inverse,
    fontSize: 13,
    fontWeight: '600',
  },
  centerBlock: {
    alignItems: 'center',
  },
  logoCardWrapper: {
    position: 'relative',
    marginBottom: spacing.xl,
  },
  logoCard: {
    width: 88,
    height: 88,
    borderRadius: 24,
    backgroundColor: colors.surface.card,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  sparkBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 28,
    height: 28,
    borderRadius: radii.pill,
    backgroundColor: colors.brand.accentGold,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.brand.gradientMid,
  },
  brandTitle: {
    color: colors.text.inverse,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  brandTagline: {
    color: colors.text.inverseMuted,
    fontSize: 15,
    fontWeight: '500',
    marginTop: spacing.xs,
  },
  featuresRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  featureText: {
    color: colors.text.inverseMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  featureDot: {
    color: colors.text.inverseMuted,
    fontSize: 12,
  },
  bottomBlock: {
    width: '100%',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  ctaButton: {
    width: '100%',
    backgroundColor: colors.surface.card,
    borderRadius: radii.pill,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  ctaButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  ctaText: {
    color: colors.brand.primary,
    fontSize: 16,
    fontWeight: '700',
  },
  boardsText: {
    color: colors.text.inverseMuted,
    fontSize: 12,
    fontWeight: '500',
  },
});
