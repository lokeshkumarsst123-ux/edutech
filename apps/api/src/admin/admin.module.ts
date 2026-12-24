import {
  Body,
  Controller,
  Delete,
  Get,
  Injectable,
  Module,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.module';

@Injectable()
export class AdminService {
  private readonly useMock = !process.env.DATABASE_URL;

  private mockSubjects = [
    { id: 'sub-1', board: { code: 'CBSE' }, studentClass: 6, name: 'Mathematics', orderIndex: 1 },
    { id: 'sub-2', board: { code: 'CBSE' }, studentClass: 6, name: 'Science', orderIndex: 2 },
    { id: 'sub-3', board: { code: 'CBSE' }, studentClass: 7, name: 'Mathematics', orderIndex: 1 },
  ];

  private mockChapters = [
    { id: 'ch-1', subjectId: 'sub-1', subject: { name: 'Mathematics', studentClass: 6 }, title: 'Knowing Our Numbers', orderIndex: 1 },
    { id: 'ch-2', subjectId: 'sub-1', subject: { name: 'Mathematics', studentClass: 6 }, title: 'Whole Numbers', orderIndex: 2 },
    { id: 'ch-3', subjectId: 'sub-2', subject: { name: 'Science', studentClass: 6 }, title: 'Components of Food', orderIndex: 1 },
  ];

  private mockLessons = [
    {
      id: 'les-1',
      chapterId: 'ch-2',
      chapter: { title: 'Whole Numbers', subject: { studentClass: 6 } },
      title: 'Properties on Number Line',
      orderIndex: 1,
      isFree: true,
      mediaAsset: { playbackUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', durationSeconds: 860, state: 'READY' },
    },
  ];

  private mockQuestions = [
    {
      id: 'q-1',
      chapterId: 'ch-2',
      prompt: 'Which is the smallest whole number?',
      options: [
        { key: 'A', label: '0' },
        { key: 'B', label: '1' },
        { key: 'C', label: '-1' },
        { key: 'D', label: '10' },
      ],
      correctKey: 'A',
    },
  ];

  private mockResults = [
    {
      id: 'res-1',
      student: { fullName: 'Aarav Sharma', phoneNumber: '9876543210' },
      assessment: { chapter: { title: 'Whole Numbers' } },
      score: 16,
      totalQuestions: 20,
      passed: true,
    },
  ];

  private mockProducts = [
    { id: 'prod-1', sku: 'GEO-BOX-01', name: 'Precision School Geometry Box', category: 'Stationery', pointPrice: 480, stock: 25, isActive: true },
    { id: 'prod-2', sku: 'PEN-SET-02', name: 'Premium Pens & Set', category: 'Stationery', pointPrice: 180, stock: 40, isActive: true },
  ];

  private mockOrders = [
    {
      id: 'ord-1',
      product: { name: 'Precision School Geometry Box' },
      student: { fullName: 'Aarav Sharma', phoneNumber: '9876543210' },
      status: 'SHIPPED',
    },
  ];

  constructor(private readonly prisma: PrismaService) {}

  async getOverview() {
    if (this.useMock) {
      return {
        students: 124,
        lessons: this.mockLessons.length,
        assessments: this.mockResults.length,
        products: this.mockProducts.length,
        orders: this.mockOrders.length,
      };
    }
    const [students, lessons, assessments, products, orders] = await Promise.all([
      this.prisma.student.count(),
      this.prisma.lesson.count(),
      this.prisma.assessmentAttempt.count(),
      this.prisma.rewardProduct.count(),
      this.prisma.order.count(),
    ]);
    return { students, lessons, assessments, products, orders };
  }

  // --- Subjects ---
  async listSubjects(board?: 'CBSE' | 'ICSE' | 'OTHER', studentClass?: number) {
    if (this.useMock) {
      return this.mockSubjects.filter(
        (s) => (!board || s.board.code === board) && (!studentClass || s.studentClass === studentClass),
      );
    }
    return this.prisma.subject.findMany({
      where: {
        ...(board ? { board: { code: board } } : {}),
        ...(studentClass ? { studentClass } : {}),
      },
      include: { board: true, _count: { select: { chapters: true } } },
      orderBy: [{ studentClass: 'asc' }, { orderIndex: 'asc' }],
    });
  }

  async createSubject(body: {
    boardCode: 'CBSE' | 'ICSE' | 'OTHER';
    studentClass: number;
    name: string;
    language?: 'en' | 'hi';
    orderIndex?: number;
  }) {
    if (this.useMock) {
      const item = {
        id: `sub-${Date.now()}`,
        board: { code: body.boardCode },
        studentClass: Number(body.studentClass),
        name: body.name.trim(),
        orderIndex: body.orderIndex ?? this.mockSubjects.length + 1,
      };
      this.mockSubjects.push(item);
      return item;
    }
    const board = await this.prisma.board.upsert({
      where: { code: body.boardCode },
      update: {},
      create: { code: body.boardCode, name: body.boardCode },
    });
    return this.prisma.subject.create({
      data: {
        boardId: board.id,
        studentClass: Number(body.studentClass),
        name: body.name.trim(),
        language: body.language ?? 'en',
        orderIndex: body.orderIndex ?? 0,
      },
    });
  }

  updateSubject(id: string, body: { name?: string; studentClass?: number; orderIndex?: number }) {
    if (this.useMock) {
      const idx = this.mockSubjects.findIndex((s) => s.id === id);
      if (idx >= 0) this.mockSubjects[idx] = { ...this.mockSubjects[idx], ...body };
      return this.mockSubjects[idx];
    }
    return this.prisma.subject.update({
      where: { id },
      data: {
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.studentClass !== undefined ? { studentClass: Number(body.studentClass) } : {}),
        ...(body.orderIndex !== undefined ? { orderIndex: Number(body.orderIndex) } : {}),
      },
    });
  }

  deleteSubject(id: string) {
    if (this.useMock) {
      this.mockSubjects = this.mockSubjects.filter((s) => s.id !== id);
      return { deleted: true };
    }
    return this.prisma.subject.delete({ where: { id } });
  }

  // --- Chapters ---
  listChapters(subjectId?: string) {
    if (this.useMock) {
      return subjectId ? this.mockChapters.filter((c) => c.subjectId === subjectId) : this.mockChapters;
    }
    return this.prisma.chapter.findMany({
      where: subjectId ? { subjectId } : undefined,
      include: { subject: true, _count: { select: { lessons: true } } },
      orderBy: { orderIndex: 'asc' },
    });
  }

  createChapter(body: { subjectId: string; title: string; description?: string; orderIndex: number }) {
    if (this.useMock) {
      const subj = this.mockSubjects.find((s) => s.id === body.subjectId);
      const item = {
        id: `ch-${Date.now()}`,
        subjectId: body.subjectId,
        subject: { name: subj?.name ?? 'Subject', studentClass: subj?.studentClass ?? 6 },
        title: body.title.trim(),
        orderIndex: Number(body.orderIndex),
      };
      this.mockChapters.push(item);
      return item;
    }
    return this.prisma.chapter.create({
      data: {
        subjectId: body.subjectId,
        title: body.title.trim(),
        description: body.description?.trim(),
        orderIndex: Number(body.orderIndex),
      },
    });
  }

  updateChapter(id: string, body: { title?: string; description?: string; orderIndex?: number }) {
    if (this.useMock) {
      const idx = this.mockChapters.findIndex((c) => c.id === id);
      if (idx >= 0) this.mockChapters[idx] = { ...this.mockChapters[idx], ...body };
      return this.mockChapters[idx];
    }
    return this.prisma.chapter.update({
      where: { id },
      data: {
        ...(body.title !== undefined ? { title: body.title.trim() } : {}),
        ...(body.description !== undefined ? { description: body.description.trim() } : {}),
        ...(body.orderIndex !== undefined ? { orderIndex: Number(body.orderIndex) } : {}),
      },
    });
  }

  deleteChapter(id: string) {
    if (this.useMock) {
      this.mockChapters = this.mockChapters.filter((c) => c.id !== id);
      return { deleted: true };
    }
    return this.prisma.chapter.delete({ where: { id } });
  }

  // --- Lessons & Video ---
  listLessons(chapterId?: string, studentClass?: number) {
    if (this.useMock) {
      return this.mockLessons.filter(
        (l) => (!chapterId || l.chapterId === chapterId) && (!studentClass || l.chapter.subject.studentClass === studentClass),
      );
    }
    return this.prisma.lesson.findMany({
      where: {
        ...(chapterId ? { chapterId } : {}),
        ...(studentClass ? { chapter: { subject: { studentClass } } } : {}),
      },
      include: { mediaAsset: true, chapter: { include: { subject: true } } },
      orderBy: { orderIndex: 'asc' },
    });
  }

  async createLesson(body: {
    chapterId: string;
    title: string;
    orderIndex: number;
    isFree?: boolean;
    playbackUrl?: string;
    durationSeconds?: number;
  }) {
    if (this.useMock) {
      const ch = this.mockChapters.find((c) => c.id === body.chapterId);
      const item = {
        id: `les-${Date.now()}`,
        chapterId: body.chapterId,
        chapter: { title: ch?.title ?? 'Chapter', subject: { studentClass: ch?.subject?.studentClass ?? 6 } },
        title: body.title.trim(),
        orderIndex: Number(body.orderIndex),
        isFree: Boolean(body.isFree),
        mediaAsset: {
          playbackUrl: body.playbackUrl?.trim() || 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
          durationSeconds: 600,
          state: 'READY',
        },
      };
      this.mockLessons.push(item);
      return item;
    }

    let mediaAssetId: string | undefined;
    if (body.playbackUrl) {
      const asset = await this.prisma.mediaAsset.create({
        data: {
          provider: 'test-hls',
          playbackUrl: body.playbackUrl.trim(),
          durationSeconds: body.durationSeconds ? Number(body.durationSeconds) : 600,
          state: 'READY',
        },
      });
      mediaAssetId = asset.id;
    }

    return this.prisma.lesson.create({
      data: {
        chapterId: body.chapterId,
        title: body.title.trim(),
        orderIndex: Number(body.orderIndex),
        isFree: Boolean(body.isFree),
        mediaAssetId,
      },
      include: { mediaAsset: true },
    });
  }

  async updateLesson(
    id: string,
    body: { title?: string; orderIndex?: number; isFree?: boolean; playbackUrl?: string },
  ) {
    if (this.useMock) {
      const idx = this.mockLessons.findIndex((l) => l.id === id);
      if (idx >= 0) this.mockLessons[idx] = { ...this.mockLessons[idx], ...body };
      return this.mockLessons[idx];
    }
    const existing = await this.prisma.lesson.findUnique({ where: { id } });
    if (body.playbackUrl && existing?.mediaAssetId) {
      await this.prisma.mediaAsset.update({
        where: { id: existing.mediaAssetId },
        data: { playbackUrl: body.playbackUrl.trim(), state: 'READY' },
      });
    }
    return this.prisma.lesson.update({
      where: { id },
      data: {
        ...(body.title !== undefined ? { title: body.title.trim() } : {}),
        ...(body.orderIndex !== undefined ? { orderIndex: Number(body.orderIndex) } : {}),
        ...(body.isFree !== undefined ? { isFree: Boolean(body.isFree) } : {}),
      },
      include: { mediaAsset: true },
    });
  }

  deleteLesson(id: string) {
    if (this.useMock) {
      this.mockLessons = this.mockLessons.filter((l) => l.id !== id);
      return { deleted: true };
    }
    return this.prisma.lesson.delete({ where: { id } });
  }

  // --- Questions ---
  listQuestions(chapterId?: string) {
    if (this.useMock) {
      return chapterId ? this.mockQuestions.filter((q) => q.chapterId === chapterId) : this.mockQuestions;
    }
    return this.prisma.question.findMany({
      where: chapterId ? { assessment: { chapterId } } : undefined,
      include: { assessment: { include: { chapter: true } } },
    });
  }

  async createQuestion(body: {
    chapterId: string;
    prompt: string;
    options: { key: string; label: string }[];
    correctKey: string;
    explanation?: string;
  }) {
    if (this.useMock) {
      const item = {
        id: `q-${Date.now()}`,
        chapterId: body.chapterId,
        prompt: body.prompt.trim(),
        options: body.options,
        correctKey: body.correctKey,
      };
      this.mockQuestions.push(item);
      return item;
    }
    let assessment = await this.prisma.assessment.findFirst({ where: { chapterId: body.chapterId } });
    if (!assessment) {
      assessment = await this.prisma.assessment.create({
        data: {
          chapterId: body.chapterId,
          title: 'Chapter Test',
        },
      });
    }
    return this.prisma.question.create({
      data: {
        assessmentId: assessment.id,
        prompt: body.prompt.trim(),
        options: body.options,
        correctKey: body.correctKey,
        explanation: body.explanation?.trim(),
      },
    });
  }

  updateQuestion(
    id: string,
    body: { prompt?: string; options?: { key: string; label: string }[]; correctKey?: string; explanation?: string },
  ) {
    if (this.useMock) {
      const idx = this.mockQuestions.findIndex((q) => q.id === id);
      if (idx >= 0) this.mockQuestions[idx] = { ...this.mockQuestions[idx], ...body };
      return this.mockQuestions[idx];
    }
    return this.prisma.question.update({
      where: { id },
      data: {
        ...(body.prompt !== undefined ? { prompt: body.prompt.trim() } : {}),
        ...(body.options !== undefined ? { options: body.options } : {}),
        ...(body.correctKey !== undefined ? { correctKey: body.correctKey } : {}),
        ...(body.explanation !== undefined ? { explanation: body.explanation.trim() } : {}),
      },
    });
  }

  deleteQuestion(id: string) {
    if (this.useMock) {
      this.mockQuestions = this.mockQuestions.filter((q) => q.id !== id);
      return { deleted: true };
    }
    return this.prisma.question.delete({ where: { id } });
  }

  // --- Results ---
  listResults() {
    if (this.useMock) return this.mockResults;
    return this.prisma.assessmentAttempt.findMany({
      include: { student: true, assessment: { include: { chapter: true } } },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  // --- Reward Products ---
  listProducts() {
    if (this.useMock) return this.mockProducts;
    return this.prisma.rewardProduct.findMany({ orderBy: { pointPrice: 'asc' } });
  }

  createProduct(body: { sku: string; name: string; category: string; pointPrice: number; stock: number }) {
    if (this.useMock) {
      const item = {
        id: `prod-${Date.now()}`,
        sku: body.sku.trim(),
        name: body.name.trim(),
        category: body.category.trim(),
        pointPrice: Number(body.pointPrice),
        stock: Number(body.stock),
        isActive: true,
      };
      this.mockProducts.push(item);
      return item;
    }
    return this.prisma.rewardProduct.create({
      data: {
        sku: body.sku.trim(),
        name: body.name.trim(),
        category: body.category.trim(),
        pointPrice: Number(body.pointPrice),
        stock: Number(body.stock),
      },
    });
  }

  updateProduct(id: string, body: { name?: string; category?: string; pointPrice?: number; stock?: number; isActive?: boolean }) {
    if (this.useMock) {
      const idx = this.mockProducts.findIndex((p) => p.id === id);
      if (idx >= 0) this.mockProducts[idx] = { ...this.mockProducts[idx], ...body };
      return this.mockProducts[idx];
    }
    return this.prisma.rewardProduct.update({
      where: { id },
      data: {
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.category !== undefined ? { category: body.category.trim() } : {}),
        ...(body.pointPrice !== undefined ? { pointPrice: Number(body.pointPrice) } : {}),
        ...(body.stock !== undefined ? { stock: Number(body.stock) } : {}),
        ...(body.isActive !== undefined ? { isActive: Boolean(body.isActive) } : {}),
      },
    });
  }

  deleteProduct(id: string) {
    if (this.useMock) {
      this.mockProducts = this.mockProducts.filter((p) => p.id !== id);
      return { deleted: true };
    }
    return this.prisma.rewardProduct.delete({ where: { id } });
  }

  // --- Orders ---
  listOrders() {
    if (this.useMock) return this.mockOrders;
    return this.prisma.order.findMany({
      include: { student: true, product: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  updateOrderStatus(id: string, status: 'PLACED' | 'CONFIRMED' | 'PACKED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED') {
    if (this.useMock) {
      const idx = this.mockOrders.findIndex((o) => o.id === id);
      if (idx >= 0) this.mockOrders[idx].status = status;
      return this.mockOrders[idx];
    }
    return this.prisma.order.update({
      where: { id },
      data: { status },
    });
  }
}

@ApiTags('admin')
@Controller('admin')
export class AdminController {
  constructor(private readonly admin: AdminService) {}

  @Get('overview')
  getOverview() {
    return this.admin.getOverview();
  }

  @Get('subjects')
  listSubjects(@Query('board') board?: 'CBSE' | 'ICSE' | 'OTHER', @Query('class') cls?: string) {
    return this.admin.listSubjects(board, cls ? Number(cls) : undefined);
  }

  @Post('subjects')
  createSubject(@Body() body: any) {
    return this.admin.createSubject(body);
  }

  @Patch('subjects/:id')
  updateSubject(@Param('id') id: string, @Body() body: any) {
    return this.admin.updateSubject(id, body);
  }

  @Delete('subjects/:id')
  deleteSubject(@Param('id') id: string) {
    return this.admin.deleteSubject(id);
  }

  @Get('chapters')
  listChapters(@Query('subjectId') subjectId?: string) {
    return this.admin.listChapters(subjectId);
  }

  @Post('chapters')
  createChapter(@Body() body: any) {
    return this.admin.createChapter(body);
  }

  @Patch('chapters/:id')
  updateChapter(@Param('id') id: string, @Body() body: any) {
    return this.admin.updateChapter(id, body);
  }

  @Delete('chapters/:id')
  deleteChapter(@Param('id') id: string) {
    return this.admin.deleteChapter(id);
  }

  @Get('lessons')
  listLessons(@Query('chapterId') chapterId?: string, @Query('class') cls?: string) {
    return this.admin.listLessons(chapterId, cls ? Number(cls) : undefined);
  }

  @Post('lessons')
  createLesson(@Body() body: any) {
    return this.admin.createLesson(body);
  }

  @Patch('lessons/:id')
  updateLesson(@Param('id') id: string, @Body() body: any) {
    return this.admin.updateLesson(id, body);
  }

  @Delete('lessons/:id')
  deleteLesson(@Param('id') id: string) {
    return this.admin.deleteLesson(id);
  }

  @Get('questions')
  listQuestions(@Query('chapterId') chapterId?: string) {
    return this.admin.listQuestions(chapterId);
  }

  @Post('questions')
  createQuestion(@Body() body: any) {
    return this.admin.createQuestion(body);
  }

  @Patch('questions/:id')
  updateQuestion(@Param('id') id: string, @Body() body: any) {
    return this.admin.updateQuestion(id, body);
  }

  @Delete('questions/:id')
  deleteQuestion(@Param('id') id: string) {
    return this.admin.deleteQuestion(id);
  }

  @Get('results')
  listResults() {
    return this.admin.listResults();
  }

  @Get('products')
  listProducts() {
    return this.admin.listProducts();
  }

  @Post('products')
  createProduct(@Body() body: any) {
    return this.admin.createProduct(body);
  }

  @Patch('products/:id')
  updateProduct(@Param('id') id: string, @Body() body: any) {
    return this.admin.updateProduct(id, body);
  }

  @Delete('products/:id')
  deleteProduct(@Param('id') id: string) {
    return this.admin.deleteProduct(id);
  }

  @Get('orders')
  listOrders() {
    return this.admin.listOrders();
  }

  @Patch('orders/:id')
  updateOrderStatus(@Param('id') id: string, @Body() body: { status: any }) {
    return this.admin.updateOrderStatus(id, body.status);
  }
}

@Module({
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
