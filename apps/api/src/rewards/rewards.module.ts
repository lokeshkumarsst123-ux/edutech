import { BadRequestException, Body, Controller, Get, Injectable, Module, NotFoundException, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.module';

@Injectable()
export class RewardsService {
  constructor(private readonly prisma: PrismaService) {}

  getProducts() {
    return this.prisma.rewardProduct.findMany({
      where: { isActive: true },
      orderBy: { pointPrice: 'asc' },
    });
  }

  async getBalance(studentId: string) {
    const agg = await this.prisma.pointsLedger.aggregate({
      where: { studentId },
      _sum: { amount: true },
    });
    return { studentId, balance: agg._sum.amount ?? 0 };
  }

  async redeem(body: { studentId: string; productId: string; address: string; idempotencyKey: string }) {
    return this.prisma.$transaction(async (tx) => {
      const product = await tx.rewardProduct.findUnique({ where: { id: body.productId } });
      if (!product || !product.isActive) throw new NotFoundException('Product not found');
      if (product.stock < 1) throw new BadRequestException('Product out of stock');

      const agg = await tx.pointsLedger.aggregate({
        where: { studentId: body.studentId },
        _sum: { amount: true },
      });
      const balance = agg._sum.amount ?? 0;
      if (balance < product.pointPrice) {
        throw new BadRequestException('Insufficient points');
      }

      await tx.rewardProduct.update({
        where: { id: product.id },
        data: { stock: { decrement: 1 } },
      });

      const order = await tx.order.create({
        data: {
          studentId: body.studentId,
          productId: product.id,
          pointsPaid: product.pointPrice,
          address: body.address,
        },
      });

      await tx.pointsLedger.create({
        data: {
          studentId: body.studentId,
          amount: -product.pointPrice,
          type: 'REWARD_REDEMPTION',
          referenceId: order.id,
          idempotencyKey: body.idempotencyKey,
        },
      });

      return order;
    });
  }

  getOrders(studentId: string) {
    return this.prisma.order.findMany({
      where: { studentId },
      include: { product: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}

@ApiTags('rewards')
@Controller('rewards')
export class RewardsController {
  constructor(private readonly rewards: RewardsService) {}

  @Get('products')
  getProducts() {
    return this.rewards.getProducts();
  }

  @Get('balance')
  getBalance(@Query('studentId') studentId: string) {
    return this.rewards.getBalance(studentId);
  }

  @Post('redeem')
  redeem(@Body() body: { studentId: string; productId: string; address: string; idempotencyKey: string }) {
    return this.rewards.redeem(body);
  }

  @Get('orders')
  getOrders(@Query('studentId') studentId: string) {
    return this.rewards.getOrders(studentId);
  }
}

@Module({
  controllers: [RewardsController],
  providers: [RewardsService],
})
export class RewardsModule {}
