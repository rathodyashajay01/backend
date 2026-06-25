import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class QuestionService {
  constructor(private prisma: PrismaService) {}

  create(quizId: string, dto: any) {
    return this.prisma.question.create({
      data: {
        text: dto.text,
        options: dto.options,
        answer: dto.answer,
        explanation: dto.explanation,
        quizId,
      },
    });
  }

  findByQuiz(quizId: string) {
    return this.prisma.question.findMany({
      where: { quizId },
    });
  }
}
