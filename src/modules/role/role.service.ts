import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { LogContextDto } from '../log/dto/log-context.dto';
import { Prisma, PrismaClient } from 'src/generated/prisma/client';
import { LogService } from '../log/log.service';
import { Table } from 'src/common/enums/audit/table.enum';
import { Action } from 'src/common/enums/audit/actions.enum';


@Injectable()
export class RoleService {

  constructor(
    private readonly prisma: PrismaClient,
    private readonly logService: LogService) { }

  async create(
    dto: CreateRoleDto,
    logCtx: LogContextDto) {
    return await this.prisma.$transaction(async (tx) => {

      const newValue = await tx.role.create({
        data: { ...dto }
      });

      await this.logService.createLog(
        logCtx,
        Table.ROLE,
        Action.INSERT,
        newValue,
        null,
        tx
      );

      return newValue;
    });
  }

  async findAll() {
    return await this.prisma.role.findMany();
  }

  async findOne(id: number) {
    return await this.prisma.role.findUnique({
      where: { id }
    });
  }

  async update(
    id: number,
    dto: UpdateRoleDto,
    logCtx: LogContextDto
  ) {
    return await this.prisma.$transaction(async (tx) => {

      const oldValue = await tx.role.findUnique({
        where: { id }
      });

      if (!oldValue) {
        throw new HttpException(
          { message: `Role com id ${id} não encontrada` },
          HttpStatus.NOT_FOUND

        );
      }

      const newValue = await tx.role.update({
        where: { id },
        data: { ...dto }
      });

      await this.logService.createLog(
        logCtx,
        Table.ROLE,
        Action.UPDATE,
        newValue,
        oldValue,
        tx
      );

      return newValue;
    });
  }

  async alteraStatus(
    id: number,
    active: boolean,
    logCtx: LogContextDto
  ) {

    return this.prisma.$transaction(async (tx) => {
      const oldValue = await tx.role.findUnique({
        where: { id }
      });

      if (!oldValue) {
        throw new HttpException(
          { message: `Role com id ${id} não encontrada` },
          HttpStatus.NOT_FOUND
        );
      }

      const newValue = await tx.role.update({
        where: { id },
        data: { active }
      });

      await this.logService.createLog(
        logCtx,
        Table.ROLE,
        Action.UPDATE,
        newValue,
        oldValue,
        tx
      );

      return newValue;
    });

  }


}
