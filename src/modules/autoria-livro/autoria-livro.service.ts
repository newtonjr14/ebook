import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateAutoriaLivroDto } from './dto/create-autoria-livro.dto';
import { UpdateAutoriaLivroDto } from './dto/update-autoria-livro.dto';
import { PrismaClient } from 'src/generated/prisma/client';
import { LogContextDto } from '../log/dto/log-context.dto';
import { LogService } from '../log/log.service';
import { Table } from 'src/common/enums/audit/table.enum';
import { Action } from 'src/common/enums/audit/actions.enum';

@Injectable()
export class AutoriaLivroService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly logService: LogService
  ) { }

  async create(
    dto: CreateAutoriaLivroDto,
    logCtx: LogContextDto) {

    return await this.prisma.$transaction(async (tx) => {

      const newValue = await tx.autoriaLivro.create(
        { data: { ...dto } }
      );

      await this.logService.createLog(
        logCtx,
        Table.AUTORIA_LIVRO,
        Action.INSERT,
        newValue,
        null,
        tx
      );

      return newValue;

    });
  }

  async findAll() {
    return await this.prisma.autoriaLivro.findMany();
  }

  async findOne(livroId: number, pessoaId: number) {
    const autoria = await this.prisma.autoriaLivro.findUnique({
      where: {
        livroId_pessoaId: {
          livroId,
          pessoaId
        }
      }
    });

    if (!autoria) {
      throw new HttpException(
        { message: 'Autoria não encontrada' },
        HttpStatus.NOT_FOUND
      );
    }

    return autoria;

  }

  async update(
    livroId: number,
    pessoaId: number,
    dto: UpdateAutoriaLivroDto,
    logCtx: LogContextDto) {

    return await this.prisma.$transaction(async (tx) => {
      const oldValue = await this.findOne(livroId, pessoaId);

      const newValue = await tx.autoriaLivro.update({
        where: {
          livroId_pessoaId: {
            livroId,
            pessoaId
          }
        },
        data: {
          ...dto
        }
      });

      await this.logService.createLog(
        logCtx,
        Table.AUTORIA_LIVRO,
        Action.UPDATE,
        newValue,
        oldValue,
        tx
      );

      return newValue;
    });
  }

  async remove(
    livroId: number,
    pessoaId: number,
    logCtx: LogContextDto) {

    return await this.prisma.$transaction(async (tx) => {
      const oldValue = await this.findOne(livroId, pessoaId);

      await tx.autoriaLivro.delete({
        where: {
          livroId_pessoaId: {
            livroId,
            pessoaId
          }
        }
      });


      await this.logService.createLog(
        logCtx,
        Table.AUTORIA_LIVRO,
        Action.DELETE,
        null,
        oldValue,
        tx
      );

    });

  }
}
