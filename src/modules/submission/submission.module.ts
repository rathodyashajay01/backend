import { Module } from '@nestjs/common';
import { SubmissionController } from './submission.controller';
import { SubmissionService } from './submission.service';
import { PrismaModule } from '../../../prisma/prisma.module';
import { CertificateModule } from '../certificate/certificate.module';
import { ProgressModule } from '../progress/progress.module';

@Module({
  imports: [PrismaModule, CertificateModule, ProgressModule],
  controllers: [SubmissionController],
  providers: [SubmissionService],
})
export class SubmissionModule {}
