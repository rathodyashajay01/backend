import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { AiQuizService } from './ai-quiz.service';
import { GenerateQuizDto } from './dto/generate-quiz.dto';

@Controller('ai-quiz')
export class AiQuizController {
  prisma: any;
  constructor(private readonly aiQuizService: AiQuizService) {}

  @Post('generate')
  async generate(@Body() dto: GenerateQuizDto) {
    return this.aiQuizService.generateQuiz(dto);
  }

  @Post('quiz-explain')
  async explainMistakes(@Body() body: any) {
    const { quizId, answers } = body;

    const quiz = await this.prisma.quiz.findUnique({
      where: { id: quizId },
      include: { questions: true },
    });

    if (!quiz) {
      throw new BadRequestException('Quiz not found');
    }

    const wrongQuestions = quiz.questions.filter((q, index) => {
      return answers[index] !== q.answer;
    });

    return { wrongQuestions };
  }
}
