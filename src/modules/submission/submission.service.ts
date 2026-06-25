import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CertificateService } from '../certificate/certificate.service';
import { ProgressService } from '../progress/progress.service';

@Injectable()
export class SubmissionService {
  constructor(
    private prisma: PrismaService,
    private certificateService: CertificateService,
    private progressService: ProgressService,
  ) {}

  async submitQuiz(quizId: string, dto: any) {
    // 1. Get quiz + questions + courseId (FIXED)
    const quiz = await this.prisma.quiz.findUnique({
      where: { id: quizId },
      include: {
        questions: true,
        course: true, // assuming relation exists
      },
    });

    if (!quiz) {
      throw new BadRequestException('Quiz not found');
    }

    if (!quiz.questions.length) {
      throw new BadRequestException('No questions in quiz');
    }

    if (!dto?.answers || typeof dto.answers !== 'object') {
      throw new BadRequestException('Answers are required');
    }

    // 2. Calculate score
    let correct = 0;

    for (const question of quiz.questions) {
      const userAnswer = dto.answers[question.id];

      if (userAnswer === question.answer) {
        correct++;
      }
    }

    const score = (correct / quiz.questions.length) * 100;
    const passed = score >= quiz.passingMark;

    // 3. Save submission FIRST (FIXED ORDER)
    const submission = await this.prisma.submission.create({
      data: {
        userId: dto.userId,
        quizId,
        score,
        answers: dto.answers,
      },
    });

    // 4. Recalculate progress AFTER submission (FIXED)
    await this.progressService.recalculateCourseProgress(
      dto.userId,
      quiz.courseId,
    );

    // 5. Certificate logic
   let certificate: any = null;

   if (passed && quiz.courseId) {
     certificate = await this.certificateService.generate(
       dto.userId,
       quiz.courseId,
     );
   }

    // 6. Response
    return {
      submission,
      score,
      correct,
      total: quiz.questions.length,
      passed,
      certificate,
    };
  }
}
