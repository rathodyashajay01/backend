import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  // 👥 USERS
  async getUsers() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
  }

  // 📚 COURSES
  async getCourses() {
    return this.prisma.course.findMany({
      include: {
        instructor: true,
        _count: {
          select: { enrollments: true },
        },
      },
    });
  }

  // 🏆 CERTIFICATES
  async getCertificates() {
    return this.prisma.certificate.findMany({
      include: {
        user: true,
        course: true,
      },
    });
  }

  // 🤖 AI USAGE STATS
  async getAIStats() {
    const total = await this.prisma.aIUsage.aggregate({
      _sum: {
        tokens: true,
      },
    });

    const logs = await this.prisma.aIUsage.findMany({
      take: 50,
      orderBy: { createdAt: 'desc' },
    });

    return {
      totalTokens: total._sum.tokens || 0,
      logs,
    };
  }

  // 📊 DASHBOARD SUMMARY
  async getSummary() {
    const users = await this.prisma.user.count();
    const courses = await this.prisma.course.count();
    const certificates = await this.prisma.certificate.count();

    return {
      users,
      courses,
      certificates,
    };
  }
}
