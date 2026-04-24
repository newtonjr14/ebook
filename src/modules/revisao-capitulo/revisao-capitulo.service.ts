import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateRevisaoCapituloDto } from './dto/create-revisao-capitulo.dto';
import { UpdateRevisaoCapituloDto } from './dto/update-revisao-capitulo.dto';
import { PrismaClient } from 'src/generated/prisma/client';
import { LogService } from '../log/log.service';
import { LogContextDto } from '../log/dto/log-context.dto';
import { Table } from 'src/common/enums/audit/table.enum';
import { Action } from 'src/common/enums/audit/actions.enum';

@Injectable()
export class RevisaoCapituloService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly logService: LogService
  ) { }


  async create(
    dto: CreateRevisaoCapituloDto,
    logCtx: LogContextDto) {

    return await this.prisma.$transaction(async (tx) => {
      const newValue = await tx.revisao.create(
        { data: { ...dto } }
      );

      await this.logService.createLog(
        logCtx,
        Table.REVISAO,
        Action.INSERT,
        newValue,
        null,
        tx

      );

      return newValue;

    });
  }

  async findAll() {
    return await this.prisma.revisao.findMany();
  }

  async findOne(id: number) {
    const revisao = await this.prisma.revisao.findUnique({
      where: { id }
    });

    if (!revisao) {
      throw new HttpException(
        { message: 'Revisão não encontrada' },
        HttpStatus.NOT_FOUND
      );
    }

    return revisao;
  }

  async update(
    id: number,
    dto: UpdateRevisaoCapituloDto,
    logCtx: LogContextDto) {

    return await this.prisma.$transaction(async (tx) => {

      const oldValue = this.findOne(id);

      const newValue = tx.revisao.update({
        where: { id },
        data: { ...dto }
      });

      await this.logService.createLog(
        logCtx,
        Table.REVISAO,
        Action.UPDATE,
        newValue,
        oldValue,
        tx
      );

      return newValue;
    });



  }

  async remove(
    id: number,
    logCtx: LogContextDto
  ) {
    return await this.prisma.$transaction(async (tx) => {
      const oldValue = this.findOne(id);

      await tx.revisao.delete({
        where: { id }
      });

      await this.logService.createLog(
        logCtx,
        Table.REVISAO,
        Action.DELETE,
        null,
        oldValue,
        tx
      );

    });
  }
}
