import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class ProgressService {
  constructor(private prisma: PrismaService) {}

  async markLessonComplete(userId: string, lessonId: string) {
    // 1. Get lesson with full hierarchy
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      include: {
        module: {
          include: {
            course: true,
          },
        },
      },
    });

    if (!lesson) {
      throw new BadRequestException('Lesson not found');
    }

    const courseId = lesson.module.course.id;

    // 2. Check enrollment
    const enrollment = await this.prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });

    if (!enrollment) {
      throw new BadRequestException('User not enrolled in this course');
    }

    // 3. Upsert progress
    await this.prisma.progress.upsert({
      where: {
        userId_lessonId: {
          userId,
          lessonId,
        },
      },
      update: {
        completed: true,
        updatedAt: new Date(),
      },
      create: {
        userId,
        lessonId,
        completed: true,
      },
    });

    // 4. Recalculate + update enrollment (single source of truth)
    const progress = await this.recalculateCourseProgress(userId, courseId);

    return progress;
  }

  async getUserProgress(userId: string, courseId: string) {
    return this.prisma.progress.findMany({
      where: {
        userId,
        lesson: {
          module: {
            courseId,
          },
        },
      },
      include: {
        lesson: true,
      },
    });
  }

  async recalculateCourseProgress(userId: string, courseId: string) {
    const totalLessons = await this.prisma.lesson.count({
      where: {
        module: {
          courseId,
        },
      },
    });

    const completedLessons = await this.prisma.progress.count({
      where: {
        userId,
        completed: true,
        lesson: {
          module: {
            courseId,
          },
        },
      },
    });

    const progressPct =
      totalLessons === 0
        ? 0
        : Math.round((completedLessons / totalLessons) * 100);

    await this.prisma.enrollment.update({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
      data: {
        progressPct,
        completed: progressPct === 100,
      },
    });

    return {
      progressPct,
      completedLessons,
      totalLessons,
    };
  }
}
