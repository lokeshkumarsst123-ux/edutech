import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../src/theme/tokens';

const TIMELINE = [
  { title: 'Order Placed', sub: 'Dec 12, 10:15 AM • Points verified', state: 'done' },
  { title: 'Order Confirmed', sub: 'Dec 12, 10:20 AM • Warehouse assigned', state: 'done' },
  { title: 'Packed', sub: 'Dec 12, 04:40 PM • Ready for dispatch', state: 'done' },
  { title: 'Shipped (In Transit)', sub: 'Arriving by Dec 16 • Delhivery #DL4921', state: 'current' },
  { title: 'Delivered', sub: 'Expected by Dec 16', state: 'pending' },
] as const;

export default function ShippingOrdersScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Shipping & Orders</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Active Order Card */}
        <View style={styles.orderCard}>
          <View style={styles.orderTop}>
            <Text style={styles.orderId}>Order #EDU-4092</Text>
            <View style={styles.shippedPill}>
              <Text style={styles.shippedText}>Shipped</Text>
            </View>
          </View>
          <View style={styles.productRow}>
            <View style={styles.thumb}>
              <Ionicons name="construct-outline" size={24} color={colors.brand.primary} />
            </View>
            <View style={styles.productInfo}>
              <Text style={styles.productTitle}>Precision Geometry Box</Text>
              <Text style={styles.productMeta}>480 pts redeemed • Est. Delivery Dec 16</Text>
            </View>
          </View>
        </View>

        {/* Delivery Progress */}
        <View style={styles.timelineCard}>
          <Text style={styles.sectionTitle}>Delivery Progress</Text>
          {TIMELINE.map((step, idx) => (
            <View key={idx} style={styles.stepRow}>
              <Ionicons
                name={
                  step.state === 'done'
                    ? 'checkmark-circle'
                    : step.state === 'current'
                      ? 'car'
                      : 'ellipse-outline'
                }
                size={20}
                color={
                  step.state === 'done'
                    ? '#16A34A'
                    : step.state === 'current'
                      ? colors.brand.primary
                      : colors.border.subtle
                }
              />
              <View style={styles.stepInfo}>
                <Text style={[styles.stepTitle, step.state === 'current' && { color: colors.brand.primary }]}>
                  {step.title}
                </Text>
                <Text style={styles.stepSub}>{step.sub}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Delivery Address */}
        <View style={styles.addressCard}>
          <Ionicons name="location-outline" size={20} color={colors.brand.primary} />
          <View style={styles.addressInfo}>
            <Text style={styles.addressTitle}>Delivery Address</Text>
            <Text style={styles.addressText}>
              Aarav Sharma • C-42, Vaishali Nagar, Jaipur, Rajasthan 302021
            </Text>
          </View>
        </View>

        {/* Past Orders */}
        <Text style={styles.sectionTitle}>Past Delivered Orders</Text>
        <View style={styles.pastCard}>
          <View>
            <Text style={styles.pastTitle}>Premium Pens & Set</Text>
            <Text style={styles.pastSub}>180 pts • Delivered Nov 28</Text>
          </View>
          <View style={styles.deliveredPill}>
            <Text style={styles.deliveredText}>Delivered</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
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
  headerTitle: { fontSize: 16, fontWeight: '800', color: colors.text.primary },
  headerSpacer: { width: 36 },
  scrollContent: { padding: spacing.lg, gap: spacing.md },
  orderCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.sm,
  },
  orderTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderId: { fontSize: 12, fontWeight: '700', color: colors.text.secondary },
  shippedPill: { backgroundColor: '#DBEAFE', paddingHorizontal: 10, paddingVertical: 3, borderRadius: radii.pill },
  shippedText: { fontSize: 11, fontWeight: '700', color: '#1D4ED8' },
  productRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  thumb: { width: 48, height: 48, borderRadius: radii.md, backgroundColor: colors.surface.tint, alignItems: 'center', justifyContent: 'center' },
  productInfo: { flex: 1 },
  productTitle: { fontSize: 15, fontWeight: '700', color: colors.text.primary },
  productMeta: { fontSize: 12, color: colors.text.secondary, marginTop: 2 },
  timelineCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.md,
  },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  stepInfo: { flex: 1 },
  stepTitle: { fontSize: 13, fontWeight: '700', color: colors.text.primary },
  stepSub: { fontSize: 11, color: colors.text.secondary, marginTop: 2 },
  addressCard: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.surface.tint,
    borderRadius: radii.lg,
    padding: spacing.md,
  },
  addressInfo: { flex: 1 },
  addressTitle: { fontSize: 13, fontWeight: '700', color: colors.text.primary },
  addressText: { fontSize: 12, color: colors.text.secondary, marginTop: 2, lineHeight: 17 },
  pastCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  pastTitle: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  pastSub: { fontSize: 12, color: colors.text.secondary, marginTop: 2 },
  deliveredPill: { backgroundColor: '#DCFCE7', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radii.pill },
  deliveredText: { fontSize: 11, fontWeight: '700', color: '#15803D' },
});
