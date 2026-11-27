import { Injectable } from '@nestjs/common';
import { CreatePoitypeDto } from './dto/create-poitype.dto.js';
import { UpdatePoitypeDto } from './dto/update-poitype.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoitypesService {
  constructor(private readonly db: PrismaService) {}

  create(dto: CreatePoitypeDto) {
    return this.db.poiType.create({ 
      data: dto 
    });
  }

  findAll() {
    return this.db.poiType.findMany();
  }

  findOne(id: number) {
    return this.db.poiType.findUnique({ 
      where: { id } 
    });
  }

  update(id: number, dto: UpdatePoitypeDto) {
    return this.db.poiType.update({ 
      where: { id }, 
      data: dto 
    });
  }

  remove(id: number) {
    return this.db.poiType.delete({ 
      where: { id } 
    });
  }
}
