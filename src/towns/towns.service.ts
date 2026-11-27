import { Injectable } from '@nestjs/common';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';


@Injectable()
export class TownsService {
  constructor(private readonly db: PrismaService) {}

  create(dto: CreateTownDto) {
    return this.db.town.create({ 
      data: dto 
    });
  }

  findAll() {
    return this.db.town.findMany();
  }

  findOne(id: number) {
    return this.db.town.findUnique({
      where: { id },
      include: { 
        pois: { 
          include: { 
            type: true 
          } 
        } 
      },
    });
  }

  update(id: number, dto: UpdateTownDto) {
    return this.db.town.update({ 
      where: { id }, 
      data: dto 
    });
  }

  remove(id: number) {
    return this.db.town.delete({ 
      where: { id } 
    });
  }
}
