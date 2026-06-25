import { Controller, Post, Param, Body } from '@nestjs/common';
import { SubmissionService } from './submission.service';
import { SubmitQuizDto } from './dto/submit-quiz.dto';

@Controller('submissions')
export class SubmissionController {
  constructor(private readonly service: SubmissionService) {}

  @Post(':quizId')
  submitQuiz(@Param('quizId') quizId: string, @Body() dto: SubmitQuizDto) {
    return this.service.submitQuiz(quizId, dto);
  }
}
