import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../src/theme/tokens';

const SUBJECTS = [
  { id: 'maths', name: 'Mathematics', chapters: '4 of 12 chapters completed', pct: 35, color: '#2563EB', bg: '#DBEAFE', icon: 'calculator-outline' as const },
  { id: 'science', name: 'Science', chapters: '3 of 10 chapters completed', pct: 28, color: '#16A34A', bg: '#DCFCE7', icon: 'flask-outline' as const },
  { id: 'english', name: 'English', chapters: '5 of 10 chapters completed', pct: 50, color: '#D97706', bg: '#FEF3C7', icon: 'book-outline' as const },
  { id: 'hindi', name: 'Hindi (हिंदी)', chapters: '2 of 10 chapters completed', pct: 20, color: '#7C3AED', bg: '#EDE9FE', icon: 'language-outline' as const },
  { id: 'social', name: 'Social Science', chapters: '2 of 12 chapters completed', pct: 17, color: '#1E1B7A', bg: '#E0E7FF', icon: 'globe-outline' as const },
];

export default function LearnSubjectsScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filtered = SUBJECTS.filter((s) =>
    s.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Learn</Text>
            <Text style={styles.subtitle}>Class 6 • CBSE • 5 Subjects</Text>
          </View>
          <View style={styles.classPill}>
            <Text style={styles.classPillText}>Class 6</Text>
            <Ionicons name="chevron-down" size={14} color={colors.brand.primary} />
          </View>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search subjects or chapters..."
            placeholderTextColor={colors.text.secondary}
          />
        </View>

        <View style={styles.list}>
          {filtered.map((subj) => (
            <Pressable
              key={subj.id}
              style={styles.card}
              onPress={() => router.push(`/subject/${subj.id}`)}
            >
              <View style={styles.cardTop}>
                <View style={[styles.iconBox, { backgroundColor: subj.bg }]}>
                  <Ionicons name={subj.icon} size={20} color={subj.color} />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{subj.name}</Text>
                  <Text style={styles.cardSub}>{subj.chapters}</Text>
                </View>
                <Text style={[styles.pctText, { color: subj.color }]}>{subj.pct}%</Text>
              </View>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${subj.pct}%`, backgroundColor: subj.color }]} />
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
  scrollContent: { padding: spacing.lg, gap: spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.text.primary },
  subtitle: { fontSize: 12, color: colors.text.secondary, marginTop: 2 },
  classPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
  },
  classPillText: { fontSize: 12, fontWeight: '700', color: colors.brand.primary },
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
  list: { gap: spacing.md },
  card: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.md,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconBox: { width: 42, height: 42, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: colors.text.primary },
  cardSub: { fontSize: 12, color: colors.text.secondary, marginTop: 2 },
  pctText: { fontSize: 13, fontWeight: '700' },
  track: { height: 6, borderRadius: radii.pill, backgroundColor: colors.border.subtle, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radii.pill },
});
