import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getUserDashboard(userId: string) {
    // 1. Enrollments
    const enrollments = await this.prisma.enrollment.findMany({
      where: { userId },
    });

    const totalCourses = enrollments.length;
    const completedCourses = enrollments.filter((e) => e.completed).length;

    const avgProgress =
      totalCourses === 0
        ? 0
        : enrollments.reduce((sum, e) => sum + e.progressPct, 0) / totalCourses;

    // 2. Submissions (quizzes)
    const submissions = await this.prisma.submission.findMany({
      where: { userId },
    });

    const totalQuizzes = submissions.length;

    const avgScore =
      totalQuizzes === 0
        ? 0
        : submissions.reduce((sum, s) => sum + s.score, 0) / totalQuizzes;

    // 3. Certificates
    const certificates = await this.prisma.certificate.count({
      where: { userId },
    });

    // 4. Recent activity (submissions + enrollments)
    const recentSubmissions = await this.prisma.submission.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    const recentEnrollments = await this.prisma.enrollment.findMany({
      where: { userId },
      orderBy: { enrolledAt: 'desc' },
      take: 5,
    });

    return {
      summary: {
        totalCourses,
        completedCourses,
        avgProgress: Math.round(avgProgress),
        totalQuizzes,
        avgScore: Math.round(avgScore),
        certificates,
      },
      recentActivity: {
        submissions: recentSubmissions,
        enrollments: recentEnrollments,
      },
    };
  }
}
