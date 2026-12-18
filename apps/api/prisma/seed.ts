import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const cbse = await prisma.board.upsert({
    where: { code: 'CBSE' },
    update: {},
    create: { code: 'CBSE', name: 'CBSE (NCERT)' },
  });

  const maths = await prisma.subject.create({
    data: {
      boardId: cbse.id,
      studentClass: 6,
      name: 'Mathematics',
      language: 'en',
      orderIndex: 1,
    },
  });

  const ch2 = await prisma.chapter.create({
    data: {
      subjectId: maths.id,
      title: 'Whole Numbers',
      description: 'Whole numbers, number line, and properties of whole numbers.',
      orderIndex: 2,
    },
  });

  const testVideo = await prisma.mediaAsset.create({
    data: {
      provider: 'test-hls',
      playbackUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      durationSeconds: 860,
      state: 'READY',
    },
  });

  await prisma.lesson.create({
    data: {
      chapterId: ch2.id,
      title: 'Properties on Number Line',
      orderIndex: 1,
      isFree: true,
      mediaAssetId: testVideo.id,
    },
  });

  await prisma.rewardProduct.upsert({
    where: { sku: 'GEO-BOX-01' },
    update: {},
    create: {
      sku: 'GEO-BOX-01',
      name: 'Precision School Geometry Box',
      category: 'Stationery',
      pointPrice: 480,
      stock: 25,
    },
  });

  console.log('EduSpark seed completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
