import { Module } from '@nestjs/common';
import { AiQuizController } from './ai-quiz.controller';
import { AiQuizService } from './ai-quiz.service';
import { PrismaService } from '../../../prisma/prisma.service';

@Module({
  controllers: [AiQuizController],
  providers: [AiQuizService, PrismaService],
})
export class AiQuizModule {}
