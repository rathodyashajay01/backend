import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
  Req,
} from '@nestjs/common';

import type { Request } from 'express';
import { CoursesService } from './courses.service';
import { DifficultyLevel, Role } from '@prisma/client';

import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  // ✅ CREATE COURSE (ONLY INSTRUCTOR / ADMIN)
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.INSTRUCTOR, Role.ADMIN)
  createCourse(
    @Body()
    body: {
      title: string;
      description: string;
      level?: DifficultyLevel;
    },
    @Req() req: Request,
  ) {
    const user = req.user as any;

    return this.coursesService.createCourse(
      body.title,
      body.description,
      user.userId,
      body.level ?? DifficultyLevel.BEGINNER,
    );
  }

  // ✅ GET ALL COURSES (PUBLIC)
  @Get()
  getAll() {
    return this.coursesService.getAllCourses();
  }

  // ✅ GET SINGLE COURSE (PUBLIC)
  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.coursesService.getCourseById(id);
  }
}
