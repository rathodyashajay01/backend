import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { Role } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  create(
    email: string,
    password: string,
    name: string,
    role: Role = Role.STUDENT,
  ) {
    return this.prisma.user.create({
      data: {
        email,
        password,
        name,
        role,
      },
    });
  }

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }
}
