import { Injectable } from '@nestjs/common';
import { CreatePoisDto } from './dto/create-pois.dto.js';
import { UpdatePoisDto } from './dto/update-pois.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoisService {
  constructor(private readonly db: PrismaService) {}

  create(dto: CreatePoisDto) {
    return this.db.poi.create({ 
      data: dto 
    });
  }

  findAll() {
    return this.db.poi.findMany({ 
      include: { 
        type: true 
      } 
    });
  }

  findOne(id: number) {
    return this.db.poi.findUnique({ 
      where: { id }, 
      include: { 
        type: true 
      } 
    });
  }

  update(id: number, dto: UpdatePoisDto) {
    return this.db.poi.update({ 
      where: { id }, 
      data: dto 
    });
  }

  remove(id: number) {
    return this.db.poi.delete({ 
      where: { id } 
    });
  }
}