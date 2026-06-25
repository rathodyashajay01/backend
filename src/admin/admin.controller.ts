import { Controller, Get, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class AdminController {
  constructor(private admin: AdminService) {}

  @Get('summary')
  getSummary() {
    return this.admin.getSummary();
  }

  @Get('users')
  getUsers() {
    return this.admin.getUsers();
  }

  @Get('courses')
  getCourses() {
    return this.admin.getCourses();
  }

  @Get('certificates')
  getCertificates() {
    return this.admin.getCertificates();
  }

  @Get('ai')
  getAIStats() {
    return this.admin.getAIStats();
  }
}
