import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  Get,
  Query,
  Param,
} from '@nestjs/common';
import { ProgressService } from './progress.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@Controller('progress')
@UseGuards(JwtAuthGuard)
export class ProgressController {
  prisma: any;
  constructor(private progressService: ProgressService) {}

  // MARK LESSON COMPLETE (clean REST version)
  @Post('lesson/complete')
  markComplete(@Req() req: any, @Body() body: { lessonId: string }) {
    const userId = req.user.userId;
    return this.progressService.markLessonComplete(userId, body.lessonId);
  }

  // GET COURSE PROGRESS
  @Get()
  getProgress(@Req() req: any, @Query('courseId') courseId: string) {
    const userId = req.user.userId;
    return this.progressService.getUserProgress(userId, courseId);
  }
  @Post('quiz-submit')
  async submitQuiz(@Req() req, @Body() body) {
    const userId = req.user.userId;

    return this.prisma.submission.create({
      data: {
        userId,
        quizId: body.quizId,
        score: body.score,
        answers: body.answers,
      },
    });
  }

  @Get(':quizId')
  getQuiz(@Param('quizId') quizId: string) {
    return this.prisma.quiz.findUnique({
      where: { id: quizId },
      include: { questions: true },
    });
  }
}
