import { Module } from '@nestjs/common';
import { AIMemoryService } from './ai-memory.service';
import { PrismaService } from '../../../prisma/prisma.service';

@Module({
  providers: [AIMemoryService, PrismaService],
  exports: [AIMemoryService],
})
export class AIMemoryModule {}
