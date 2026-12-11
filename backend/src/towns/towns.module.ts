import { Module } from '@nestjs/common';
import { TownsService } from './towns.service.js';
import { TownsController } from './towns.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  controllers: [TownsController],
  providers: [TownsService, PrismaService],
})
export class TownsModule {}
