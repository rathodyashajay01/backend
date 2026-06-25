import { Module } from '@nestjs/common';
import { PrismaModule } from '../../../prisma/prisma.module';
import { EnrollmentController } from './enrollment.controller';
import { EnrollmentService } from './enrollment.service';
import { AppController } from '../../app.controller';
import { AppService } from '../../app.service';
import { AuthModule } from '../../auth/auth.module';
import { TestController } from '../../test/test.controller';
import { CourseModule } from '../courses/courses.module';
import { ModuleModule } from '../courses/module.module';
import { LessonModule } from '../courses/module/lesson/lesson.module';
import { ProgressModule } from '../progress/progress.module';

@Module({
  imports: [PrismaModule],
  controllers: [EnrollmentController],
  providers: [EnrollmentService],
})
export class EnrollmentModule {}
@Module({
  imports: [
    AuthModule,
    CourseModule, // 👈 ADD THIS
    ModuleModule,
    ProgressModule, // 👈 ADD THIS
    LessonModule,
    EnrollmentModule,
  ],
  controllers: [AppController, TestController],
  providers: [AppService],
})
export class AppModule {}
