import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePersonRoleDto } from './dto/create-person-role.dto';
import { UpdatePersonRoleDto } from './dto/update-person-role.dto';
import { Prisma, PrismaClient } from 'src/generated/prisma/client';
import { LogContextDto } from '../log/dto/log-context.dto';
import { LogService } from '../log/log.service';
import { Table } from 'src/common/enums/audit/table.enum';
import { Action } from 'src/common/enums/audit/actions.enum';

@Injectable()
export class PersonRoleService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly logService: LogService
  ) { }

  async create(
    dto: CreatePersonRoleDto,
    logCtx: LogContextDto) {

    return await this.prisma.$transaction(async (tx) => {

      const newValue = await tx.personRole.create({
        data: dto,
        include: {
          person: true,
          role: true
        }
      });

      await this.logService.createLog(
        logCtx,
        Table.PERSON_ROLE,
        Action.ASSIGN_ROLE,
        newValue,
        null,
        tx
      );

      return newValue;


    });

  }

  async remove(
    personId: number,
    roleId: number,
    logCtx: LogContextDto
  ) {

    return await this.prisma.$transaction(async (tx) => {

      const oldValue = await tx.personRole.findUnique({
        where: {
          personId_roleId: {
            personId,
            roleId
          },
        },
        include: {
          person: true,
          role: true
        }
      });

      if (!oldValue) {
        throw new HttpException(
          { message: 'Role não encontrada' },
          HttpStatus.NOT_FOUND
        );
      }

      await tx.personRole.delete({
        where: {
          personId_roleId: {
            personId,
            roleId
          }
        }
      });

      await this.logService.createLog(
        logCtx,
        Table.PERSON_ROLE,
        Action.REMOVE_ROLE,
        null,
        oldValue,
        tx
      );

      return { message: 'Role removida com sucesso' };

    });
  }

  async findAll() {
    return await this.prisma.personRole.findMany({
      include: {
        person: true,
        role: true
      }
    });
  }


}
