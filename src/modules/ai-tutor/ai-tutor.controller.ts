import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { AiTutorService } from './ai-tutor.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@Controller('ai-tutor')
@UseGuards(JwtAuthGuard)
export class AiTutorController {
  constructor(private readonly service: AiTutorService) {}

  @Post('v2')
  askTutor(@Req() req, @Body() body: { courseId: string; message: string }) {
    return this.service.chat(req.user.userId, body.courseId, body.message);
  }
}
