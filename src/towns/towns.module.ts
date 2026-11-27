import { Module } from '@nestjs/common';
import { TownsService } from './towns.service.js';
import { TownsController } from './towns.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  imports: [PrismaService],
  controllers: [TownsController],
  providers: [TownsService],
})
export class TownsModule {}
