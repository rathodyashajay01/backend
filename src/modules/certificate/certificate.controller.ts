import { Controller, Get, Param } from '@nestjs/common';
import { CertificateService } from './certificate.service';

@Controller('certificates')
export class CertificateController {
  constructor(private service: CertificateService) {}

  @Get('user/:userId')
  getUserCertificates(@Param('userId') userId: string) {
    return this.service.getUserCertificates(userId);
  }

  @Get(':id')
  getCertificate(@Param('id') id: string) {
    return this.service.getCertificateById(id);
  }
}
