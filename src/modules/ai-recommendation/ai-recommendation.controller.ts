import { Controller, Get, Param, Post } from '@nestjs/common';
import { AIRecommendationService } from './ai-recommendation.service';

@Controller('ai-recommendations')
export class AIRecommendationController {
  constructor(private service: AIRecommendationService) {}

  @Post(':userId/generate')
  generate(@Param('userId') userId: string) {
    return this.service.generateRecommendations(userId);
  }

  @Get(':userId')
  get(@Param('userId') userId: string) {
    return this.service.getRecommendations(userId);
  }
}
