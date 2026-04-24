import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Prisma, PrismaClient } from 'src/generated/prisma/client';
import * as bcrypt from 'bcrypt';
import { LogContextDto } from '../log/dto/log-context.dto';
import { LogService } from '../log/log.service';
import { Action } from 'src/common/enums/audit/actions.enum';
import { Table } from 'src/common/enums/audit/table.enum';


@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly logService: LogService) { }

  /**
   * 
   * @param dto 
   * @param logCtx 
   * @param tx 
   * @returns 
   */
  private async resolvePerson(
    dto: CreateUserDto,
    logCtx: LogContextDto,
    tx: Prisma.TransactionClient
  ): Promise<number> {

    if (dto.person && dto.personId) {
      throw new HttpException(
        { message: 'Informe apenas personId ou person, não ambos' },
        HttpStatus.BAD_REQUEST
      );
    }

    /**
     * se a existir pessoaId no dto
     */
    if (dto.personId) {
      const person = await tx.person.findUnique({
        where: { id: dto.personId },
        include: { users: true }
      });

      if (!person) {
        throw new HttpException(
          { message: 'Pessoa não encontrada' },
          HttpStatus.NOT_FOUND
        );
      }

      if (person.users) {
        throw new HttpException(
          { message: 'Esta pessoa já possui um usuário associado' },
          HttpStatus.CONFLICT
        );
      }

      return person.id;

    } else if (dto.person) {// se pessoa não existir no dto, criar
      const newPerson = await tx.person.create({
        data: dto.person
      });

      await this.logService.createLog(
        logCtx,
        Table.PERSON,
        Action.INSERT,
        newPerson,
        null,
        tx
      );

      return newPerson.id;

    } else { //regra inválida, caso não exista nem o personId e nem os dados
      throw new HttpException(
        { message: 'Informe personId ou dados da pessoa' },
        HttpStatus.BAD_REQUEST
      );
    }

  }


  /**
   * 
   * @param dto 
   * @param logCtx 
   * @returns 
   */
  async create(
    dto: CreateUserDto,
    logCtx: LogContextDto
  ) {

    return await this.prisma.$transaction(async (tx) => {

      if (await tx.user.findUnique({ where: { email: dto.email } })) {
        throw new HttpException({ message: 'Email já cadastrado' }, HttpStatus.CONFLICT);
      }

      if (await tx.user.findUnique({ where: { username: dto.username } })) {
        throw new HttpException({ message: 'Username já cadastrado' }, HttpStatus.CONFLICT);

      }

      const personId = await this.resolvePerson(dto, logCtx, tx);


      const hashedPassword = await bcrypt.hash(dto.password, 10);
      const { password, person, personId: _, ...userData } = dto; /*personId: _ significa para descartar essa variavel, ja vem outra do codigo*/

      const newValue = await tx.user.create({
        data: {
          ...userData,
          password: hashedPassword,
          personId
        }
      });

      await this.logService.createLog(
        logCtx,
        Table.USER,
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
   * @param id 
   * @param dto 
   * @param logCtx 
   * @returns 
   */
  async update(
    id: number,
    dto: UpdateUserDto,
    logCtx: LogContextDto
  ) {

    return await this.prisma.$transaction(async (tx) => {
      const oldValue = await tx.user.findUnique({
        where: { id }
      });

      if (!oldValue) {
        throw new HttpException(
          { message: `Usuário com id ${id} não encontrado` },
          HttpStatus.NOT_FOUND
        );
      }

      if (dto.email && dto.email !== oldValue.email) { //validando email
        if (await tx.user.findUnique({ where: { email: dto.email } })) {
          throw new HttpException({ message: 'Email já cadastrado' }, HttpStatus.CONFLICT);
        }
      }

      if (dto.username && dto.username !== oldValue.username) {//validando username
        if (await tx.user.findUnique({ where: { username: dto.username } })) {
          throw new HttpException({ message: 'Username já cadastrado' }, HttpStatus.CONFLICT);
        }
      }

      if (dto.person || dto.personId) { //bloquear a troca de pessoa
        throw new HttpException(
          { message: 'Não é permitido alterar a pessoa associada ao usuário' },
          HttpStatus.BAD_REQUEST
        );
      }

      if (id === 1) {
        throw new HttpException(
          { message: 'Não é permitido alterar usuário administrador' },
          HttpStatus.UNAUTHORIZED
        );
      }

      let password: string | undefined; //senha opcional

      if (dto.password) {
        password = await bcrypt.hash(dto.password, 10);
      }

      const { person, personId, ...userData } = dto;

      const newValue = await tx.user.update({
        where: { id },
        data: {
          ...userData,
          ...(password && { password })
        }
      });

      await this.logService.createLog(
        logCtx,
        Table.USER,
        Action.UPDATE,
        newValue,
        oldValue,
        tx
      );

      return newValue;

    });

  }


  async findForUsername(username: string) {
    return await this.prisma.user.findUnique({
      where: { username },
      include: {
        person: {
          include: {
            personRoles: {
              include: {
                role: true
              }
            }
          }
        }
      }      
    });
  }

  async findAllAtivos() {
    return await this.prisma.user.findMany({
      where: { status: 1 }
    });
  }

  async findAll() {
    return await this.prisma.user.findMany();
  }

  async findOne(id: number) {
    return await this.prisma.user.findUnique({
      where: { id }
    });

  }
}
