import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../src/theme/tokens';

const OPTIONS = [
  { key: 'A', label: '0' },
  { key: 'B', label: '1' },
  { key: 'C', label: '-1' },
  { key: 'D', label: '10' },
];

export default function ChapterTestScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string>('A');
  const [currentQ, setCurrentQ] = useState<number>(1);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Top Bar */}
      <View style={styles.header}>
        <Pressable style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close" size={20} color={colors.text.primary} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerMeta}>Whole Numbers • Pass: 60%</Text>
          <Text style={styles.headerTitle}>Question {currentQ} of 20</Text>
        </View>
        <View style={styles.timerPill}>
          <Ionicons name="time-outline" size={14} color={colors.brand.primary} />
          <Text style={styles.timerText}>18:45</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.questionMetaRow}>
          <Text style={styles.qBadge}>Multiple Choice • 1 pt</Text>
          <Text style={styles.savedText}>Auto-saved</Text>
        </View>

        <Text style={styles.questionText}>Which is the smallest whole number?</Text>

        {/* Options */}
        <View style={styles.optionsList}>
          {OPTIONS.map((opt) => {
            const active = selected === opt.key;
            return (
              <Pressable
                key={opt.key}
                style={[styles.optionCard, active && styles.optionCardActive]}
                onPress={() => setSelected(opt.key)}
              >
                <View style={[styles.optionKey, active && styles.optionKeyActive]}>
                  <Text style={[styles.optionKeyText, active && styles.optionKeyTextActive]}>
                    {opt.key}
                  </Text>
                </View>
                <Text style={styles.optionLabel}>{opt.label}</Text>
                {active && <Ionicons name="checkmark-circle" size={20} color={colors.brand.primary} />}
              </Pressable>
            );
          })}
        </View>

        {/* Question Navigator */}
        <View style={styles.navigatorCard}>
          <View style={styles.navHeader}>
            <Text style={styles.navTitle}>Question Navigator (15/20 answered)</Text>
            <Text style={styles.navReq}>All 20 required</Text>
          </View>
          <View style={styles.navGrid}>
            {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => {
              const isCurrent = num === currentQ;
              const isAnswered = num <= 15 && !isCurrent;
              return (
                <Pressable
                  key={num}
                  style={[
                    styles.navCell,
                    isCurrent && styles.navCellCurrent,
                    isAnswered && styles.navCellAnswered,
                  ]}
                  onPress={() => setCurrentQ(num)}
                >
                  <Text
                    style={[
                      styles.navCellText,
                      (isCurrent || isAnswered) && { color: colors.text.inverse },
                    ]}
                  >
                    {num}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Bottom Buttons */}
        <View style={styles.bottomRow}>
          <Pressable
            style={styles.prevBtn}
            onPress={() => setCurrentQ((q) => Math.max(1, q - 1))}
          >
            <Text style={styles.prevBtnText}>Previous</Text>
          </Pressable>
          <Pressable
            style={styles.submitBtn}
            onPress={() => router.replace('/test/result')}
          >
            <Text style={styles.submitBtnText}>Submit Test</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface.background },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, gap: spacing.sm },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerMeta: { fontSize: 11, color: colors.text.secondary },
  headerTitle: { fontSize: 15, fontWeight: '800', color: colors.text.primary },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surface.tint,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },
  timerText: { fontSize: 12, fontWeight: '700', color: colors.brand.primary },
  scrollContent: { padding: spacing.lg, gap: spacing.md },
  questionMetaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  qBadge: { fontSize: 11, fontWeight: '700', color: colors.brand.primary, backgroundColor: colors.surface.tint, paddingHorizontal: 8, paddingVertical: 4, borderRadius: radii.sm },
  savedText: { fontSize: 11, color: colors.text.secondary },
  questionText: { fontSize: 18, fontWeight: '800', color: colors.text.primary, lineHeight: 24 },
  optionsList: { gap: spacing.sm },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.md,
    padding: spacing.md,
  },
  optionCardActive: { borderColor: colors.brand.primary, backgroundColor: colors.surface.tint },
  optionKey: { width: 28, height: 28, borderRadius: radii.pill, backgroundColor: colors.surface.background, alignItems: 'center', justifyContent: 'center' },
  optionKeyActive: { backgroundColor: colors.brand.primary },
  optionKeyText: { fontSize: 12, fontWeight: '700', color: colors.text.primary },
  optionKeyTextActive: { color: colors.text.inverse },
  optionLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.text.primary },
  navigatorCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    gap: spacing.sm,
  },
  navHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  navTitle: { fontSize: 12, fontWeight: '700', color: colors.text.primary },
  navReq: { fontSize: 11, fontWeight: '600', color: colors.brand.primary },
  navGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  navCell: { width: 28, height: 28, borderRadius: 6, backgroundColor: colors.surface.background, alignItems: 'center', justifyContent: 'center' },
  navCellCurrent: { backgroundColor: colors.brand.primary },
  navCellAnswered: { backgroundColor: '#16A34A' },
  navCellText: { fontSize: 11, fontWeight: '700', color: colors.text.primary },
  bottomRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs },
  prevBtn: {
    flex: 1,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.pill,
    paddingVertical: 14,
    alignItems: 'center',
  },
  prevBtnText: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  submitBtn: {
    flex: 1,
    backgroundColor: colors.brand.primary,
    borderRadius: radii.pill,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitBtnText: { fontSize: 14, fontWeight: '700', color: colors.text.inverse },
});
