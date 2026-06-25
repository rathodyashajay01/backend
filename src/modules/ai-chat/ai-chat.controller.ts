import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AIChatService } from './ai-chat.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@Controller('ai-chat')
export class AIChatController {
  constructor(private service: AIChatService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  ask(@Req() req, @Body() body: { message: string; courseId?: string }) {
    return this.service.ask(req.user.userId, body.message, body.courseId);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  history(@Req() req) {
    return this.service.getHistory(req.user.id);
  }
}
