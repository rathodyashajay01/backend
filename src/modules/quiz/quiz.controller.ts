import { Controller, Post, Get, Body, Param, Query, Req } from '@nestjs/common';
import { QuizService } from './quiz.service';
import { CreateQuizDto } from './dto/quiz.dto';

@Controller('quizzes')
export class QuizController {
  prisma: any;
  constructor(private readonly quizService: QuizService) {}

  @Post()
  create(@Body() dto: CreateQuizDto) {
    return this.quizService.create(dto);
  }

  @Get('course/:courseId')
  findByCourse(@Param('courseId') courseId: string) {
    return this.quizService.findByCourse(courseId);
  }
  @Get('quiz-review')
  async getQuizReview(@Query('quizId') quizId: string, @Req() req: any) {
    const userId = req.user.userId;

    const submission = await this.prisma.submission.findFirst({
      where: {
        quizId,
        userId,
      },
    });

    const quiz = await this.prisma.quiz.findUnique({
      where: { id: quizId },
      include: { questions: true },
    });

    return {
      quiz,
      submission,
    };
  }
}
