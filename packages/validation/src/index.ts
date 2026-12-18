import { z } from 'zod';

export const indianPhoneSchema = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number');

export const otpSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, 'Enter a valid 6-digit OTP');

export const studentClassSchema = z.number().int().min(5).max(12);

export const educationBoardSchema = z.enum(['CBSE', 'ICSE', 'OTHER']);

export const learningLanguageSchema = z.enum(['en', 'hi']);

export const onboardingProfileSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(80),
  studentClass: studentClassSchema,
  board: educationBoardSchema,
  language: learningLanguageSchema,
});
