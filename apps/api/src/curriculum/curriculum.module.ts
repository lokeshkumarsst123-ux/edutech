import { Controller, Get, Injectable, Module, NotFoundException, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.module';

@Injectable()
export class CurriculumService {
  constructor(private readonly prisma: PrismaService) {}

  async getSubjects(board: 'CBSE' | 'ICSE' | 'OTHER' = 'CBSE', studentClass = 6, language: 'en' | 'hi' = 'en') {
    return this.prisma.subject.findMany({
      where: {
        board: { code: board },
        studentClass: Number(studentClass),
        language,
        status: 'PUBLISHED',
      },
      orderBy: { orderIndex: 'asc' },
      include: {
        _count: { select: { chapters: true } },
      },
    });
  }

  async getChapters(subjectId: string) {
    const subject = await this.prisma.subject.findUnique({
      where: { id: subjectId },
      include: {
        chapters: {
          where: { status: 'PUBLISHED' },
          orderBy: { orderIndex: 'asc' },
          include: {
            lessons: {
              where: { status: 'PUBLISHED' },
              orderBy: { orderIndex: 'asc' },
              include: { mediaAsset: true },
            },
          },
        },
      },
    });
    if (!subject) throw new NotFoundException('Subject not found');
    return subject;
  }

  async getLesson(lessonId: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { mediaAsset: true, chapter: true },
    });
    if (!lesson) throw new NotFoundException('Lesson not found');
    return lesson;
  }
}

@ApiTags('curriculum')
@Controller('curriculum')
export class CurriculumController {
  constructor(private readonly curriculum: CurriculumService) {}

  @Get('subjects')
  getSubjects(
    @Query('board') board?: 'CBSE' | 'ICSE' | 'OTHER',
    @Query('class') studentClass?: string,
    @Query('language') language?: 'en' | 'hi',
  ) {
    return this.curriculum.getSubjects(board, studentClass ? Number(studentClass) : 6, language);
  }

  @Get('subjects/:id/chapters')
  getChapters(@Param('id') id: string) {
    return this.curriculum.getChapters(id);
  }

  @Get('lessons/:id')
  getLesson(@Param('id') id: string) {
    return this.curriculum.getLesson(id);
  }
}

@Module({
  controllers: [CurriculumController],
  providers: [CurriculumService],
})
export class CurriculumModule {}
