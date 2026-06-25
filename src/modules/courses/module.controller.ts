import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ModuleService } from './module.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('modules')
export class ModuleController {
  constructor(private moduleService: ModuleService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.INSTRUCTOR, Role.ADMIN)
  create(@Body() body: any) {
    return this.moduleService.createModule(
      body.courseId,
      body.title,
      body.order,
    );
  }

  @Get('course/:courseId')
  getByCourse(@Param('courseId') courseId: string) {
    return this.moduleService.getModulesByCourse(courseId);
  }
}
