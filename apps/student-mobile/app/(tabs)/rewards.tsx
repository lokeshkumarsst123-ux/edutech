import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../src/theme/tokens';

const CATEGORIES = ['All', 'Stationery', 'Books', 'Science Kits'] as const;

const PRODUCTS = [
  { id: 'pens', name: 'Premium Pens & Set', pts: 180, category: 'Stationery', canRedeem: true, icon: 'pencil-outline' as const },
  { id: 'geometry', name: 'Geometry Box', pts: 480, category: 'Stationery', canRedeem: true, icon: 'construct-outline' as const },
  { id: 'storybook', name: 'Storybook Collection', pts: 700, category: 'Books', canRedeem: true, icon: 'library-outline' as const },
  { id: 'artkit', name: 'Art & Craft Kit', pts: 900, category: 'Stationery', canRedeem: true, icon: 'color-palette-outline' as const },
  { id: 'sciencekit', name: 'Science Experiment Kit', pts: 1800, category: 'Science Kits', canRedeem: false, need: 560, icon: 'flask-outline' as const },
  { id: 'backpack', name: 'School Backpack', pts: 2500, category: 'Stationery', canRedeem: false, need: 1260, icon: 'bag-outline' as const },
];

export default function RewardsStoreScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const filtered = PRODUCTS.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const matchesQuery = p.name.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Rewards Store</Text>
            <Text style={styles.subtitle}>Redeem points for school gear</Text>
          </View>
          <View style={styles.pointsPill}>
            <Ionicons name="star" size={14} color="#B45309" />
            <Text style={styles.pointsText}>1,240 pts</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search stationery, kits, books..."
            placeholderTextColor={colors.text.secondary}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
          {CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <Pressable
                key={cat}
                style={[styles.catPill, active && styles.catPillActive]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[styles.catText, active && styles.catTextActive]}>{cat}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.grid}>
          {filtered.map((item) => (
            <Pressable
              key={item.id}
              style={styles.card}
              onPress={() => router.push(`/reward/${item.id}`)}
            >
              <View style={styles.imageBox}>
                <Ionicons name={item.icon} size={32} color={colors.brand.primary} />
              </View>
              <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
              <View style={styles.cardFooter}>
                <Text style={styles.ptsLabel}>{item.pts} pts</Text>
                <View style={[styles.badge, item.canRedeem ? styles.badgeGreen : styles.badgeGray]}>
                  <Text style={[styles.badgeText, item.canRedeem ? styles.badgeTextGreen : styles.badgeTextGray]}>
                    {item.canRedeem ? 'Can Redeem' : `Need ${item.need}`}
                  </Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.background },
  scrollContent: { padding: spacing.lg, gap: spacing.md },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.text.primary },
  subtitle: { fontSize: 12, color: colors.text.secondary },
  pointsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
  },
  pointsText: { fontSize: 13, fontWeight: '800', color: '#92400E' },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.text.primary },
  catRow: { gap: spacing.sm },
  catPill: {
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radii.pill,
  },
  catPillActive: { backgroundColor: colors.brand.primary, borderColor: colors.brand.primary },
  catText: { fontSize: 12, fontWeight: '600', color: colors.text.primary },
  catTextActive: { color: colors.text.inverse },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  card: {
    width: '48.5%',
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.sm,
  },
  imageBox: {
    height: 96,
    borderRadius: radii.md,
    backgroundColor: colors.surface.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productName: { fontSize: 13, fontWeight: '700', color: colors.text.primary, minHeight: 34 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ptsLabel: { fontSize: 12, fontWeight: '800', color: colors.brand.primary },
  badge: { paddingHorizontal: 6, paddingVertical: 3, borderRadius: radii.sm },
  badgeGreen: { backgroundColor: '#DCFCE7' },
  badgeGray: { backgroundColor: '#F3F4F6' },
  badgeText: { fontSize: 10, fontWeight: '700' },
  badgeTextGreen: { color: '#15803D' },
  badgeTextGray: { color: colors.text.secondary },
});
