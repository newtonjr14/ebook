import { Injectable } from '@nestjs/common';
import { CreateAutorDto } from './dto/create-autor.dto';
import { UpdateAutorDto } from './dto/update-autor.dto';
import { PrismaClient } from 'src/generated/prisma/client';

@Injectable()
export class AutorService {
  constructor(
    private readonly prisma: PrismaClient
  ) { }

  async create(dto: CreateAutorDto) {    
    return await this.prisma.autor.create({
      data: dto
    });
  }

  async findAllAtivos() {
    return await this.prisma.autor.findMany({
      where: { status: 1 }
    });
  }

  findAll() {
    return 1;
  }

  findOne(id: number) {
    return `This action returns a #${id} autor`;
  }

  update(id: number, updateAutorDto: UpdateAutorDto) {
    return `This action updates a #${id} autor`;
  }

  remove(id: number) {
    return `This action removes a #${id} autor`;
  }
}
