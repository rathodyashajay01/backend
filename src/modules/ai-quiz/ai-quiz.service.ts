import { BadRequestException, Injectable } from '@nestjs/common';

import Groq from 'groq-sdk';

import { PrismaService } from '../../../prisma/prisma.service';
import { GenerateQuizDto } from './dto/generate-quiz.dto';

@Injectable()
export class AiQuizService {
  constructor(private prisma: PrismaService) {}

  private groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  async generateQuiz(dto: GenerateQuizDto) {
    const lesson = await this.prisma.lesson.findUnique({
      where: {
        id: dto.lessonId,
      },
      include: {
        module: {
          include: {
            course: true,
          },
        },
      },
    });

    if (!lesson) {
      throw new BadRequestException('Lesson not found');
    }

    if (!lesson.content) {
      throw new BadRequestException('Lesson content is empty');
    }

    const prompt = `
Generate ${dto.questionCount} multiple choice questions.

Difficulty: ${dto.difficulty}

Lesson Title:
${lesson.title}

Lesson Content:
${lesson.content}

Return ONLY valid JSON.

Format:

{
  "questions": [
    {
      "text": "Question",
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answer": "A",
      "explanation": "Explanation"
    }
  ]
}
`;

    const completion = await this.groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'You are an educational quiz generator. Return only JSON.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.5,
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new BadRequestException('AI returned empty response');
    }

    let parsed: any;

    try {
      parsed = JSON.parse(content);
    } catch {
      throw new BadRequestException('Invalid AI JSON response');
    }

    const quiz = await this.prisma.quiz.create({
      data: {
        title: `${lesson.title} Quiz`,
        courseId: lesson.module.course.id,

        questions: {
          create: parsed.questions.map((q) => ({
            text: q.text,
            options: q.options,
            answer: q.answer,
            explanation: q.explanation,
          })),
        },
      },

      include: {
        questions: true,
      },
    });

    return quiz;
  }
}
