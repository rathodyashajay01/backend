import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';

import { LessonService } from './lesson.service';
import { LessonType, Role } from '@prisma/client';
import { JwtAuthGuard } from '../../../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../../../auth/guards/roles.guard';
import { Roles } from '../../../../auth/decorators/roles.decorator';

@Controller('lessons')
export class LessonController {
  constructor(private lessonService: LessonService) {}

  // CREATE LESSON
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.INSTRUCTOR, Role.ADMIN)
  create(@Body() body: any) {
    return this.lessonService.createLesson({
      moduleId: body.moduleId,
      title: body.title,
      type: body.type as LessonType,
      order: body.order,
      content: body.content,
      videoUrl: body.videoUrl,
      durationMin: body.durationMin,
    });
  }

  // GET LESSONS BY MODULE
  @Get('module/:moduleId')
  getByModule(@Param('moduleId') moduleId: string) {
    return this.lessonService.getByModule(moduleId);
  }

  // GET SINGLE LESSON
  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.lessonService.getOne(id);
  }

  // UPDATE LESSON
  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.INSTRUCTOR, Role.ADMIN)
  update(@Param('id') id: string, @Body() body: any) {
    return this.lessonService.update(id, body);
  }

  // DELETE LESSON
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.INSTRUCTOR, Role.ADMIN)
  delete(@Param('id') id: string) {
    return this.lessonService.delete(id);
  }
}
