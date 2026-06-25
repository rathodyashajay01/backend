import { Module } from '@nestjs/common';
import { AdminModule } from './admin/admin.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ProgressModule } from './modules/progress/progress.module';
import { CourseModule } from './modules/courses/courses.module';
import { ModuleModule } from './modules/courses/module.module';
import { LessonModule } from './modules/courses/module/lesson/lesson.module';
import { EnrollmentModule } from './modules/enrollment/enrollment.module';
import { CategoryModule } from './modules/category/category.module';
import { QuizModule } from './modules/quiz/quiz.module';
import { QuestionModule } from './modules/question/question.module';
import { SubmissionModule } from './modules/submission/submission.module';
import { CertificateModule } from './modules/certificate/certificate.module';
import { AIRecommendationModule } from './modules/ai-recommendation/ai-recommendation.module';
import { AIChatModule } from './modules/ai-chat/ai-chat.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { AiTutorModule } from './modules/ai-tutor/ai-tutor.module';
import { AiQuizModule } from './modules/ai-quiz/ai-quiz.module';

@Module({
  imports: [
    AuthModule,
    AdminModule,
    CourseModule,
    ModuleModule,
    LessonModule,
    ProgressModule,
    EnrollmentModule,
    CategoryModule,
    QuizModule,
    QuestionModule,
    SubmissionModule,
    CertificateModule,
    AIRecommendationModule,
    AIChatModule,
    DashboardModule,
    AiTutorModule,
    AiQuizModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
