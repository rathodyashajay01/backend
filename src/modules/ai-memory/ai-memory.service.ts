import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class AIMemoryService {
  constructor(private prisma: PrismaService) {}

  async saveMessage(
    userId: string,
    courseId: string,
    role: string,
    content: string,
    topic?: string,
  ) {
    return this.prisma.aIMemory.create({
      data: {
        userId,
        courseId,
        role,
        content,
        topic,
      },
    });
  }

  async getMemory(userId: string, courseId: string) {
    return this.prisma.aIMemory.findMany({
      where: { userId, courseId },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
  }

  async clearMemory(userId: string, courseId: string) {
    return this.prisma.aIMemory.deleteMany({
      where: { userId, courseId },
    });
  }
}
