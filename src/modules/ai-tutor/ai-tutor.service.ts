import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import Groq from 'groq-sdk';

@Injectable()
export class AiTutorService {
  private groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  constructor(private prisma: PrismaService) {}

  async chat(userId: string, courseId: string, message: string) {
    const cleanMessage = message?.trim();

    // ✅ 1. Validate input
    if (!cleanMessage) {
      throw new Error('Message cannot be empty');
    }

    if (!courseId?.trim()) {
      throw new Error('courseId is required');
    }

    // ✅ 2. Fetch course FIRST (before saving memory)
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: {
        modules: {
          include: {
            lessons: {
              select: {
                title: true,
                content: true,
              },
            },
          },
        },
      },
    });

    if (!course) {
      throw new Error('Course not found');
    }

    // ✅ 3. Save user message AFTER validation
    await this.prisma.aIMemory.create({
      data: {
        userId,
        courseId,
        role: 'user',
        content: cleanMessage,
      },
    });

    // ✅ 4. Get memory (last 10 messages)
    const memory = await this.prisma.aIMemory.findMany({
      where: { userId, courseId },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    const memoryContext = memory
      .reverse()
      .map((m) => `${m.role}: ${m.content}`)
      .join('\n');

    // ✅ 5. Safe course context (prevent token overflow)
    const courseContext = course.modules
      .flatMap((m) => m.lessons)
      .slice(0, 10)
      .map(
        (l) => `Title: ${l.title}\nContent: ${l.content?.slice(0, 500) || ''}`,
      )
      .join('\n\n');

    // ✅ 6. Prompt
    const prompt = `
You are an expert AI tutor inside an LMS platform.

COURSE:
${course.title}

COURSE CONTENT:
${courseContext}

PAST CONVERSATION:
${memoryContext}

STUDENT QUESTION:
${cleanMessage}

RULES:
- Explain step-by-step
- Keep it simple
- Use examples
- If not in course content, still answer clearly
`;

    // ✅ 7. GROQ API CALL
    const response = await this.groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful AI tutor inside a learning platform.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
    });

    const aiReply = response.choices[0]?.message?.content || '';

    // ✅ 8. Save AI response correctly
    await this.prisma.aIMemory.create({
      data: {
        userId,
        courseId,
        role: 'assistant', // ✅ FIXED (was "ai")
        content: aiReply,
      },
    });

    return {
      response: aiReply,
    };
  }
}
