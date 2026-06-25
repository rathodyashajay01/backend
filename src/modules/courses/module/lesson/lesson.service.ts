import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../prisma/prisma.service';
import { LessonType } from '@prisma/client';

@Injectable()
export class LessonService {
  constructor(private prisma: PrismaService) {}

  createLesson(data: {
    moduleId: string;
    title: string;
    type: LessonType;
    order: number;
    content?: string;
    videoUrl?: string;
    durationMin?: number;
  }) {
    return this.prisma.lesson.create({
      data,
    });
  }

  getByModule(moduleId: string) {
    return this.prisma.lesson.findMany({
      where: { moduleId },
      orderBy: { order: 'asc' },
    });
  }

  getOne(id: string) {
    return this.prisma.lesson.findUnique({
      where: { id },
    });
  }

  update(id: string, data: any) {
    return this.prisma.lesson.update({
      where: { id },
      data,
    });
  }

  delete(id: string) {
    return this.prisma.lesson.delete({
      where: { id },
    });
  }
}
