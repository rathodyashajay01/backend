import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import Groq from 'groq-sdk';

@Injectable()
export class AIChatService {
  private groq: Groq;

  constructor(private prisma: PrismaService) {
    this.groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  }

  async ask(userId: string, message: string, courseId?: string) {
    if (!userId) {
      throw new Error('userId is required');
    }

    // Get user context
    const enrollments = await this.prisma.enrollment.findMany({
      where: { userId },
    });

    const submissions = await this.prisma.submission.findMany({
      where: { userId },
      take: 5,
      orderBy: { createdAt: 'desc' },
    });

    const progress = enrollments.map((e) => ({
      courseId: e.courseId,
      progress: e.progressPct,
    }));

    const systemContext = `
You are an AI tutor inside an LMS.

User Progress:
${JSON.stringify(progress)}

Recent Quiz Performance:
${JSON.stringify(submissions)}

Rules:
- Explain simply
- Give short answers
- Focus on learning
- If user is weak, suggest revision
`;

    // Call Groq
    const response = await this.groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: systemContext,
        },
        {
          role: 'user',
          content: message,
        },
      ],
    });

    const aiResponse = response.choices?.[0]?.message?.content ?? 'No response';

    // ✅ FIXED: Create chat session using relation connect
    const chat = await this.prisma.aIChat.create({
      data: {
        title: message.substring(0, 50),

        user: {
          connect: {
            id: userId,
          },
        },

        ...(courseId && {
          course: {
            connect: {
              id: courseId,
            },
          },
        }),
      },
    });

    // Save user + assistant messages
    await this.prisma.aIMemory.createMany({
      data: [
        {
          userId,
          chatId: chat.id,
          courseId,
          role: 'user',
          content: message,
          type: 'chat',
        },
        {
          userId,
          chatId: chat.id,
          courseId,
          role: 'assistant',
          content: aiResponse,
          type: 'chat',
        },
      ],
    });

    return {
      chatId: chat.id,
      response: aiResponse,
    };
  }

  async getHistory(userId: string) {
    return this.prisma.aIChat.findMany({
      where: { userId },
      include: {
        messages: {
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
