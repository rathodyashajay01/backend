import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class ModuleService {
  constructor(private prisma: PrismaService) {}

  createModule(courseId: string, title: string, order: number) {
    return this.prisma.module.create({
      data: {
        courseId,
        title,
        order,
      },
    });
  }

  getModulesByCourse(courseId: string) {
    return this.prisma.module.findMany({
      where: { courseId },
      include: {
        lessons: true,
      },
      orderBy: {
        order: 'asc',
      },
    });
  }

  deleteModule(id: string) {
    return this.prisma.module.delete({
      where: { id },
    });
  }
}
