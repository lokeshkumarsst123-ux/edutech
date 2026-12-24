import { Module } from '@nestjs/common';
import { AdminModule } from './admin/admin.module';
import { AssessmentsModule } from './assessments/assessments.module';
import { AuthModule } from './auth/auth.module';
import { CurriculumModule } from './curriculum/curriculum.module';
import { HealthController } from './health.controller';
import { PrismaModule } from './prisma/prisma.module';
import { RewardsModule } from './rewards/rewards.module';

@Module({
  imports: [PrismaModule, AuthModule, CurriculumModule, AssessmentsModule, RewardsModule, AdminModule],
  controllers: [HealthController],
})
export class AppModule {}
