import { Body, Controller, Get, Injectable, Module, NotFoundException, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.module';

@Injectable()
export class AssessmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async getByChapter(chapterId: string) {
    const assessment = await this.prisma.assessment.findFirst({
      where: { chapterId },
      include: {
        questions: {
          select: { id: true, prompt: true, options: true },
        },
      },
    });
    if (!assessment) throw new NotFoundException('Assessment not found for chapter');
    return assessment;
  }

  async submit(
    assessmentId: string,
    body: { studentId: string; idempotencyKey: string; answers: Record<string, string> },
  ) {
    const existing = await this.prisma.assessmentAttempt.findUnique({
      where: { idempotencyKey: body.idempotencyKey },
    });
    if (existing) return existing;

    const assessment = await this.prisma.assessment.findUnique({
      where: { id: assessmentId },
      include: { questions: true },
    });
    if (!assessment) throw new NotFoundException('Assessment not found');

    let score = 0;
    for (const q of assessment.questions) {
      if (body.answers[q.id] === q.correctKey) {
        score += 1;
      }
    }
    const total = assessment.questions.length;
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const passed = pct >= assessment.passingPct;

    return this.prisma.$transaction(async (tx) => {
      const attempt = await tx.assessmentAttempt.create({
        data: {
          studentId: body.studentId,
          assessmentId,
          score,
          totalQuestions: total,
          passed,
          idempotencyKey: body.idempotencyKey,
        },
      });

      if (passed) {
        await tx.pointsLedger.create({
          data: {
            studentId: body.studentId,
            amount: 25,
            type: 'ASSESSMENT_PASS',
            referenceId: attempt.id,
            idempotencyKey: `pts-${body.idempotencyKey}`,
          },
        });
      }

      return attempt;
    });
  }
}

@ApiTags('assessments')
@Controller('assessments')
export class AssessmentsController {
  constructor(private readonly assessments: AssessmentsService) {}

  @Get('chapter/:chapterId')
  getByChapter(@Param('chapterId') chapterId: string) {
    return this.assessments.getByChapter(chapterId);
  }

  @Post(':id/submit')
  submit(
    @Param('id') id: string,
    @Body() body: { studentId: string; idempotencyKey: string; answers: Record<string, string> },
  ) {
    return this.assessments.submit(id, body);
  }
}

@Module({
  controllers: [AssessmentsController],
  providers: [AssessmentsService],
})
export class AssessmentsModule {}
