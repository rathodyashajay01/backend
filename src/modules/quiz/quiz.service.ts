import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateQuizDto } from './dto/quiz.dto';

@Injectable()
export class QuizService {
  groq: any;
  constructor(private prisma: PrismaService) {}

  create(dto: CreateQuizDto) {
    return this.prisma.quiz.create({
      data: {
        title: dto.title,
        courseId: dto.courseId,
        passingMark: dto.passingMark ?? 70,
      },
    });
  }

  findByCourse(courseId: string) {
    return this.prisma.quiz.findMany({
      where: { courseId },
      include: {
        questions: true,
      },
    });
  }

  generatePrompt(wrongQuestions: any[], answers: any[], quiz: any) {
    return `
You are an expert tutor.

Explain why the student got these questions wrong.

For each question:
- Give simple explanation
- Teach the correct concept
- Keep it beginner friendly

Return JSON only:

{
  "explanations": [
    {
      "question": "...",
      "explanation": "..."
    }
  ]
}

Questions:
${wrongQuestions
  .map(
    (q) => `
Q: ${q.text}
Student Answer: ${answers[quiz.questions.indexOf(q)]}
Correct Answer: ${q.answer}
`,
  )
  .join('\n')}
`;
  }

  async createCompletion(prompt: string) {
    const completion = await this.groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful educational tutor. Return ONLY JSON.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.3,
    });

    return completion.choices[0]?.message?.content;
  }

  private parseAI(text: string) {
    try {
      const cleaned = text
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();

      return JSON.parse(cleaned);
    } catch {
      throw new BadRequestException('Invalid AI response');
    }
  }
}
