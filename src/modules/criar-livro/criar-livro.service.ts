import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateCriarLivroDto } from './dto/create-criar-livro.dto';
import { UpdateCriarLivroDto } from './dto/update-criar-livro.dto';
import { LogService } from '../log/log.service';
import { LogContextDto } from '../log/dto/log-context.dto';
import { PrismaClient } from 'src/generated/prisma/client';
import { Table } from 'src/common/enums/audit/table.enum';
import { Action } from 'src/common/enums/audit/actions.enum';


@Injectable()
export class CriarLivroService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly logService: LogService
  ) { }

  /***
   * 
   */
  async criar(
    dto: CreateCriarLivroDto,
    logCtx: LogContextDto) {

    return await this.prisma.$transaction(async (tx) => {

      const newValue = await tx.livro.create({
        data: {
          ...dto,
          dataPublicacao: dto.dataPublicacao ? new Date(dto.dataPublicacao) : null
        }
      });

      await this.logService.createLog(
        logCtx,
        Table.LIVRO,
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
   * @returns 
   */
  async listarTodos() {
    return await this.prisma.livro.findMany({
      include: {
        capitulos: true,
        autoriaLivro: true
      }
    });
  }


  /**
   * 
   * @param id 
   * @returns 
   */
  async buscarPorId(id: number) {
    const livro = await this.prisma.livro.findUnique({
      where: { id },
      include: {
        capitulos: true,
        autoriaLivro: true

      }
    });

    if (!livro) {
      throw new HttpException(
        { message: 'Livro não encontrado' },
        HttpStatus.NOT_FOUND
      );
    }

    return livro;
  }


  /**
   * 
   * @param id 
   * @param dto 
   * @param logCtx 
   * @returns 
   */
  async atualizar(
    id: number,
    dto: UpdateCriarLivroDto,
    logCtx: LogContextDto
  ) {

    return await this.prisma.$transaction(async (tx) => {

      const oldValue = await this.buscarPorId(id);

      const newValue = await tx.livro.update({
        where: { id },
        data: {
          ...dto,
          dataPublicacao: dto.dataPublicacao ? new Date(dto.dataPublicacao) : undefined
        }
      });


      await this.logService.createLog(
        logCtx,
        Table.LIVRO,
        Action.UPDATE,
        newValue,
        oldValue,
        tx
      );

      return newValue;
    });
  }

  async remover(
    id: number,
    logCtx: LogContextDto) {


    return await this.prisma.$transaction(async (tx) => {

      const oldValue = this.buscarPorId(id);

      await tx.livro.delete({
        where: { id }
      });

      await this.logService.createLog(
        logCtx,
        Table.LIVRO,
        Action.DELETE,
        null,
        oldValue,
        tx
      );

    });
  }

}
