import { Module } from '@nestjs/common';
import { PoitypesService } from './poitypes.service.js';
import { PoitypesController } from './poitypes.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  imports: [PrismaService],
  controllers: [PoitypesController],
  providers: [PoitypesService],
})
export class PoitypesModule {}
