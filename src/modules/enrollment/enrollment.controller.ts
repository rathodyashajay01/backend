import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common';

import { EnrollmentService } from './enrollment.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@Controller('enrollment')
export class EnrollmentController {
  constructor(private enrollmentService: EnrollmentService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  enroll(@Req() req: any, @Body() body: any) {
    return this.enrollmentService.enroll(req.user.userId, body.courseId);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  getMyEnrollments(@Req() req: any) {
    return this.enrollmentService.getUserEnrollments(req.user.userId);
  }
}
