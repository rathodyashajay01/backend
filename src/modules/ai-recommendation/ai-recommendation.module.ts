import { Module } from '@nestjs/common';
import { PrismaModule } from '../../../prisma/prisma.module';
import { AIRecommendationService } from './ai-recommendation.service';
import { AIRecommendationController } from './ai-recommendation.controller';

@Module({
  imports: [PrismaModule],
  controllers: [AIRecommendationController],
  providers: [AIRecommendationService],
})
export class AIRecommendationModule {}
