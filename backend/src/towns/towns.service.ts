import { Injectable } from '@nestjs/common';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TownsService {
  private readonly db: PrismaService
  constructor(db:PrismaService) {
    this.db = db;
  }
  create(createTownDto: CreateTownDto) {
    return this.db.town.create({
      data:createTownDto
    })
  }

  findAll() {
    return this.db.town.findMany()
  }

  findOne(id: number) {
    return this.db.town.findUniqueOrThrow({where:{id:id}});
  }

  update(id: number, updateTownDto: UpdateTownDto) {
    return this.db.town.update({
      where:{id:id},
      data:updateTownDto
    })
  }

  remove(id: number) {
    return this.db.town.delete({where:{id:id}});
  }
}
