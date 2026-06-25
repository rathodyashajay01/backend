import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { randomUUID } from 'crypto';

@Injectable()
export class CertificateService {
  constructor(private prisma: PrismaService) {}

  async generate(userId: string, courseId: string) {
    // 1. Prevent duplicate certificates
    const existing = await this.prisma.certificate.findFirst({
      where: { userId, courseId },
    });

    if (existing) {
      return existing;
    }

    // 2. Create certificate
    return this.prisma.certificate.create({
      data: {
        userId,
        courseId,
        certificateNo: randomUUID(),
      },
    });
  }

  async getUserCertificates(userId: string) {
    return this.prisma.certificate.findMany({
      where: { userId },
      include: {
        course: true,
      },
    });
  }

  async getCertificateById(id: string) {
    return this.prisma.certificate.findUnique({
      where: { id },
      include: {
        user: true,
        course: true,
      },
    });
  }
}
