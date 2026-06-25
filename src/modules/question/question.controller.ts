import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { QuestionService } from './question.service';

@Controller('questions')
export class QuestionController {
  constructor(private readonly service: QuestionService) {}

  @Post(':quizId')
  create(@Param('quizId') quizId: string, @Body() dto: any) {
    return this.service.create(quizId, dto);
  }

  @Get('quizId')
  findByQuiz(@Param('quizId') quizId: string) {
    return this.service.findByQuiz(quizId);
  }
}
