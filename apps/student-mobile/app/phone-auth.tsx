import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { z } from 'zod';
import { colors, radii, spacing } from '../src/theme/tokens';

const phoneSchema = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number');

const otpSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, 'Enter a valid 6-digit verification code');

export default function PhoneAuthScreen() {
  const router = useRouter();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleSendOtp = () => {
    const parsed = phoneSchema.safeParse(phone);
    if (!parsed.success) {
      setError(parsed.error.errors[0]?.message ?? 'Invalid phone number');
      return;
    }
    setError(null);
    setStep('otp');
    setCooldown(30);
  };

  const handleVerifyOtp = () => {
    const parsed = otpSchema.safeParse(otp);
    if (!parsed.success) {
      setError(parsed.error.errors[0]?.message ?? 'Invalid OTP');
      return;
    }
    setError(null);
    router.push('/onboarding-profile');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Top Bar */}
          <View style={styles.topBar}>
            <Pressable
              style={styles.backButton}
              onPress={() => (step === 'otp' ? setStep('phone') : router.back())}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
            </Pressable>

            <View style={styles.dotsRow}>
              <View style={[styles.dot, styles.dotActive]} />
              <View style={[styles.dot, step === 'otp' && styles.dotActive]} />
              <View style={styles.dot} />
            </View>
            <View style={styles.topBarSpacer} />
          </View>

          {/* Icon Badge */}
          <View style={styles.iconBadge}>
            <Ionicons
              name={step === 'phone' ? 'phone-portrait-outline' : 'shield-checkmark-outline'}
              size={22}
              color={colors.brand.primary}
            />
          </View>

          {step === 'phone' ? (
            <>
              <Text style={styles.title}>Enter your mobile number</Text>
              <Text style={styles.subtitle}>
                We will send a 6-digit verification code to sign you in securely.
              </Text>

              <Text style={styles.label}>Mobile Number</Text>
              <View style={styles.phoneRow}>
                <View style={styles.countryBox}>
                  <Text style={styles.countryText}>IN +91</Text>
                </View>
                <TextInput
                  style={styles.phoneInput}
                  value={phone}
                  onChangeText={(text) => {
                    setPhone(text.replace(/[^0-9]/g, '').slice(0, 10));
                    if (error) setError(null);
                  }}
                  placeholder="9876543210"
                  placeholderTextColor={colors.text.secondary}
                  keyboardType="number-pad"
                  maxLength={10}
                  returnKeyType="done"
                />
              </View>

              {error && <Text style={styles.errorText}>{error}</Text>}

              <View style={styles.infoBox}>
                <Ionicons name="information-circle-outline" size={18} color={colors.brand.primary} />
                <Text style={styles.infoText}>
                  By continuing, you confirm parent/guardian consent for students under 18 and agree
                  to EduSpark's Terms & Privacy Policy.
                </Text>
              </View>

              <View style={styles.spacer} />

              <Pressable
                style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
                onPress={handleSendOtp}
                accessibilityRole="button"
                accessibilityLabel="Continue"
              >
                <Text style={styles.primaryButtonText}>Continue</Text>
              </Pressable>
            </>
          ) : (
            <>
              <Text style={styles.title}>Verify your number</Text>
              <Text style={styles.subtitle}>
                Enter the 6-digit code sent to +91 {phone}.
              </Text>

              <Text style={styles.label}>Verification Code</Text>
              <TextInput
                style={styles.otpInput}
                value={otp}
                onChangeText={(text) => {
                  setOtp(text.replace(/[^0-9]/g, '').slice(0, 6));
                  if (error) setError(null);
                }}
                placeholder="• • • • • •"
                placeholderTextColor={colors.text.secondary}
                keyboardType="number-pad"
                maxLength={6}
                textAlign="center"
              />

              {error && <Text style={styles.errorText}>{error}</Text>}

              <Pressable
                disabled={cooldown > 0}
                onPress={() => setCooldown(30)}
                style={styles.resendRow}
              >
                <Text style={[styles.resendText, cooldown > 0 && styles.resendDisabled]}>
                  {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend OTP'}
                </Text>
              </Pressable>

              <View style={styles.spacer} />

              <Pressable
                style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
                onPress={handleVerifyOtp}
                accessibilityRole="button"
                accessibilityLabel="Verify & Continue"
              >
                <Text style={styles.primaryButtonText}>Verify & Continue</Text>
              </Pressable>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: radii.pill,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.border.subtle,
  },
  dotActive: {
    width: 18,
    backgroundColor: colors.brand.primary,
  },
  topBarSpacer: { width: 38 },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: radii.md,
    backgroundColor: colors.surface.tint,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    color: colors.text.secondary,
    lineHeight: 20,
    marginBottom: spacing.xl,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  countryBox: {
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
  },
  countryText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  otpInput: {
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 8,
    color: colors.text.primary,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '500',
    marginTop: spacing.sm,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.surface.tint,
    borderRadius: radii.md,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: colors.text.secondary,
    lineHeight: 17,
  },
  resendRow: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
  resendText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.brand.primary,
  },
  resendDisabled: {
    color: colors.text.secondary,
  },
  spacer: {
    flex: 1,
    minHeight: spacing.xl,
  },
  primaryButton: {
    backgroundColor: colors.brand.primary,
    borderRadius: radii.pill,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  primaryButtonText: {
    color: colors.text.inverse,
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.9,
  },
});
