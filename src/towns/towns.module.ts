import { Module } from '@nestjs/common';
import { TownsService } from './towns.service.js';
import { TownsController } from './towns.controller.js';
import { PrismaModule } from '../prisma/prisma.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [TownsController],
  providers: [TownsService],
})
export class TownsModule {}
