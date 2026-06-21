import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';

export interface HealthStatus {
  status: 'ok';
  service: string;
  database: {
    connected: boolean;
  };
}

@Injectable()
export class HealthService {
  private readonly prisma: PrismaService;

  constructor(prisma: PrismaService) {
    this.prisma = prisma;
  }

  async getStatus(): Promise<HealthStatus> {
    await this.prisma.$queryRaw`SELECT 1`;

    return {
      status: 'ok',
      service: 'storeops-lite-api',
      database: {
        connected: true,
      },
    };
  }
}
