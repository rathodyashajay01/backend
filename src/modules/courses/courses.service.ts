import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { DifficultyLevel } from '@prisma/client';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  createCourse(
    title: string,
    description: string,
    instructorId: string,
    level: DifficultyLevel,
  ) {
    return this.prisma.course.create({
      data: {
        title,
        description,
        instructorId,
        level,
        slug: title.toLowerCase().replace(/\s+/g, '-'),
      },
    });
  }

  getAllCourses() {
    return this.prisma.course.findMany({
      include: {
        instructor: true,
        category: true,
      },
    });
  }

  getCourseById(id: string) {
    return this.prisma.course.findUnique({
      where: { id },
      include: {
        modules: true,
        instructor: true,
      },
    });
  }
}
