import { BadRequestException, Body, Controller, Injectable, Module, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.module';

@Injectable()
export class AuthService {
  private readonly otpStore = new Map<string, { code: string; expiresAt: number }>();

  constructor(private readonly prisma: PrismaService) {}

  async sendOtp(phoneNumber: string) {
    if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
      throw new BadRequestException('Enter a valid 10-digit Indian mobile number');
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    this.otpStore.set(phoneNumber, { code, expiresAt: Date.now() + 5 * 60_000 });

    if (process.env.NODE_ENV !== 'production') {
      console.log(`[EduSpark Dev OTP] +91 ${phoneNumber} -> ${code}`);
    }

    return { sent: true, expiresInSeconds: 300 };
  }

  async verifyOtp(phoneNumber: string, otp: string) {
    const record = this.otpStore.get(phoneNumber);
    if (!record || record.expiresAt < Date.now() || record.code !== otp) {
      throw new BadRequestException('Invalid or expired OTP');
    }
    this.otpStore.delete(phoneNumber);

    const student = await this.prisma.student.upsert({
      where: { phoneNumber },
      update: {},
      create: { phoneNumber },
    });

    return {
      verified: true,
      student,
      needsOnboarding: !student.fullName || !student.studentClass || !student.board,
    };
  }

  async updateProfile(body: {
    phoneNumber: string;
    fullName: string;
    studentClass: number;
    board: 'CBSE' | 'ICSE' | 'OTHER';
    language: 'en' | 'hi';
  }) {
    if (body.studentClass < 5 || body.studentClass > 12) {
      throw new BadRequestException('Class must be between 5 and 12');
    }
    return this.prisma.student.upsert({
      where: { phoneNumber: body.phoneNumber },
      update: {
        fullName: body.fullName.trim(),
        studentClass: body.studentClass,
        board: body.board,
        language: body.language,
      },
      create: {
        phoneNumber: body.phoneNumber,
        fullName: body.fullName.trim(),
        studentClass: body.studentClass,
        board: body.board,
        language: body.language,
      },
    });
  }
}

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('otp/send')
  sendOtp(@Body() body: { phoneNumber: string }) {
    return this.auth.sendOtp(body.phoneNumber);
  }

  @Post('otp/verify')
  verifyOtp(@Body() body: { phoneNumber: string; otp: string }) {
    return this.auth.verifyOtp(body.phoneNumber, body.otp);
  }

  @Post('profile')
  updateProfile(
    @Body()
    body: {
      phoneNumber: string;
      fullName: string;
      studentClass: number;
      board: 'CBSE' | 'ICSE' | 'OTHER';
      language: 'en' | 'hi';
    },
  ) {
    return this.auth.updateProfile(body);
  }
}

@Module({
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
