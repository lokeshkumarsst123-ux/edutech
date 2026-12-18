import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../src/theme/tokens';

export default function ProductDetailsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.iconBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Product Details</Text>
        <Pressable style={styles.iconBtn}>
          <Ionicons name="heart-outline" size={18} color={colors.text.primary} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.imageCard}>
          <Ionicons name="construct-outline" size={64} color={colors.brand.primary} />
        </View>

        <View style={styles.stockRow}>
          <View style={styles.inStockPill}>
            <Text style={styles.inStockText}>In Stock</Text>
          </View>
          <Text style={styles.deliveryText}>Est. delivery: 4–6 days</Text>
        </View>

        <Text style={styles.productTitle}>Precision School Geometry Box</Text>
        <View style={styles.priceRow}>
          <Text style={styles.pricePts}>480 pts</Text>
          <Text style={styles.priceClass}>Recommended: Classes 5–10</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoHeading}>What's Included</Text>
          <Text style={styles.infoBody}>
            Durable metallic case with self-centering compass, divider, 180° protractor, 15 cm scale,
            two set squares, pencil, and eraser.
          </Text>
        </View>

        <View style={styles.balanceCard}>
          <View style={styles.balanceRow}>
            <Text style={styles.balanceLabel}>Current Balance</Text>
            <Text style={styles.balanceValue}>1,240 pts</Text>
          </View>
          <View style={styles.balanceRow}>
            <Text style={styles.balanceLabel}>Points to Deduct</Text>
            <Text style={styles.deductValue}>-480 pts</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.balanceRow}>
            <Text style={styles.balanceLabelBold}>Remaining Balance</Text>
            <Text style={styles.remainingValue}>760 pts</Text>
          </View>
        </View>

        <Pressable style={styles.redeemBtn} onPress={() => router.push('/orders')}>
          <Ionicons name="gift-outline" size={18} color={colors.text.inverse} />
          <Text style={styles.redeemBtnText}>Redeem Now • 480 pts</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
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
  headerTitle: { fontSize: 15, fontWeight: '700', color: colors.text.primary },
  scrollContent: { padding: spacing.lg, gap: spacing.md },
  imageCard: {
    height: 210,
    borderRadius: radii.xl,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stockRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  inStockPill: { backgroundColor: '#DCFCE7', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radii.pill },
  inStockText: { fontSize: 11, fontWeight: '700', color: '#15803D' },
  deliveryText: { fontSize: 12, color: colors.text.secondary },
  productTitle: { fontSize: 20, fontWeight: '800', color: colors.text.primary },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  pricePts: { fontSize: 18, fontWeight: '800', color: colors.brand.primary },
  priceClass: { fontSize: 12, color: colors.text.secondary },
  infoCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.xs,
  },
  infoHeading: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  infoBody: { fontSize: 13, color: colors.text.secondary, lineHeight: 19 },
  balanceCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.sm,
  },
  balanceRow: { flexDirection: 'row', justifyContent: 'space-between' },
  balanceLabel: { fontSize: 13, color: colors.text.secondary },
  balanceValue: { fontSize: 13, fontWeight: '700', color: colors.text.primary },
  deductValue: { fontSize: 13, fontWeight: '700', color: '#DC2626' },
  divider: { height: 1, backgroundColor: colors.border.subtle },
  balanceLabelBold: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  remainingValue: { fontSize: 14, fontWeight: '800', color: '#15803D' },
  redeemBtn: {
    backgroundColor: colors.brand.primary,
    borderRadius: radii.pill,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  redeemBtnText: { color: colors.text.inverse, fontSize: 15, fontWeight: '700' },
});
