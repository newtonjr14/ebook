import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';
import { PrismaClient } from 'src/generated/prisma/client';
import { LogService } from '../log/log.service';
import { LogContextDto } from '../log/dto/log-context.dto';
import { Action } from 'src/common/enums/audit/actions.enum';
import { Table } from 'src/common/enums/audit/table.enum';

@Injectable()
export class PersonService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly logService: LogService) { }

  /**
   * 
   * @param dto 
   * @param logCtx contexto de log
   * @returns pessoa criada
   */
  async create(
    dto: CreatePersonDto,
    logCtx: LogContextDto
  ) {

    return await this.prisma.$transaction(async (tx) => {

      const newValue = await tx.person.create({
        data: dto
      });

      await this.logService.createLog(
        logCtx,
        Table.PERSON,
        Action.INSERT,
        newValue,
        null,
        tx
      );

      return newValue;

    });
  }


  /**
   * 
   * @returns todas as pessoas
   */
  async findAll() {
    return await this.prisma.person.findMany();
  }


  /**
   * 
   * @param id 
   * @returns pessoa por id
   */
  async findOne(id: number) {
    const person = await this.prisma.person.findUnique({
      where: { id },
      include: {
        users: true
      }
    });

    if (!person) {
      throw new HttpException(
        { message: `Pessoa com id ${id} não foi encontrada` },
        HttpStatus.NOT_FOUND
      );
    }

    return person;
  }


  /**
   * 
   * @param id 
   * @param dto 
   * @param logCtx  
   * @returns pessoa atualizada
   */
  async update(
    id: number,
    dto: UpdatePersonDto,
    logCtx: LogContextDto
  ) {

    const person = await this.findOne(id);
    if (!person) {
      throw new HttpException(
        { message: `Pessoa com id ${id} não foi encontrada` },
        HttpStatus.NOT_FOUND
      );
    }

    const { users, ...oldValue } = person;
    
    if (users?.username === 'sysadm') { 
      throw new HttpException(
        { message: 'Não é possível modificar o administrador' },
        HttpStatus.UNAUTHORIZED
      );

    }

    return await this.prisma.$transaction(async (tx) => {

      const newValue = await tx.person.update({
        where: { id },
        data: dto
      })

      await this.logService.createLog(
        logCtx,
        Table.PERSON,
        Action.UPDATE,
        newValue,
        oldValue,
        tx
      );

      return newValue;
    });
  }

  /*remove(id: number) {
    return `This action removes a #${id} person`;
  }*/
}
