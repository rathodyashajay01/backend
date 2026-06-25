import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  aiUsage: any;
  private _aIUsage: any;
  public get aIUsage(): any {
    return this._aIUsage;
  }
  public set aIUsage(value: any) {
    this._aIUsage = value;
  }
  async onModuleInit() {
    await this.$connect();
  }
}
