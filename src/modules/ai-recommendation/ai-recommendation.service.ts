import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class AIRecommendationService {
  constructor(private prisma: PrismaService) {}

  async generateRecommendations(userId: string) {
    // 1. Get user progress
    const enrollments = await this.prisma.enrollment.findMany({
      where: { userId },
      include: { course: true },
    });

    // 2. Get already enrolled course IDs
    const enrolledCourseIds = enrollments.map((e) => e.courseId);

    // 3. Find all available courses
    const allCourses = await this.prisma.course.findMany({
      where: {
        id: {
          notIn: enrolledCourseIds,
        },
        published: true,
      },
    });

    // 4. Simple scoring algorithm (MVP AI)
    const recommendations = allCourses.map((course) => {
      let score = 50; // base score

      const isBeginner = course.level === 'BEGINNER';
      const isIntermediate = course.level === 'INTERMEDIATE';

      // boost score logic
      if (isBeginner) score += 20;
      if (isIntermediate) score += 10;

      // if user has low progress, suggest beginner courses
      const avgProgress =
        enrollments.reduce((sum, e) => sum + e.progressPct, 0) /
        (enrollments.length || 1);

      if (avgProgress < 40 && isBeginner) {
        score += 20;
      }

      return {
        userId,
        courseId: course.id,
        score,
        reason:
          score > 80
            ? 'Highly recommended based on your learning pattern'
            : 'Recommended for skill improvement',
      };
    });

    // 5. Save recommendations (replace old ones)
    await this.prisma.aIRecommendation.deleteMany({
      where: { userId },
    });

    await this.prisma.aIRecommendation.createMany({
      data: recommendations,
    });

    return recommendations.sort((a, b) => b.score - a.score);
  }

  async getRecommendations(userId: string) {
    return this.prisma.aIRecommendation.findMany({
      where: { userId },
      include: { course: true },
      orderBy: { score: 'desc' },
    });
  }
}
