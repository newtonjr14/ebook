import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateComentarioDto } from './dto/create-comentario.dto';
import { UpdateComentarioDto } from './dto/update-comentario.dto';
import { PrismaClient } from 'src/generated/prisma/client';
import { LogContextDto } from '../log/dto/log-context.dto';
import { LogService } from '../log/log.service';
import { Table } from 'src/common/enums/audit/table.enum';
import { Action } from 'src/common/enums/audit/actions.enum';

@Injectable()
export class ComentariosService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly logService: LogService

  ) { }

  async criarComentario(
    capituloId: number,
    texto: string,
    logCtx: LogContextDto
  ) {

    const capitulo = await this.prisma.capitulo.findUnique({
      where: { id: capituloId }
    });

    if (!capitulo) {
      throw new HttpException(
        { message: "Capítulo não encontrato" },
        HttpStatus.NOT_FOUND
      );
    }

    return await this.prisma.$transaction(async (tx) => {

      const newValue = await tx.comentarioCapitulo.create({
        data: {
          texto,
          capituloId,
          userId: logCtx.userId
        },
      });


      await this.logService.createLog(
        logCtx,
        Table.COMENTARIO_CAPITULO,
        Action.INSERT,
        newValue,
        null,
        tx
      );

      return newValue;

    });



  }


  async listarPorCapitulo(capituloId: number) {
    return await this.prisma.comentarioCapitulo.findMany({
      where: { capituloId },
      orderBy: {
        createdAt: 'desc'
      },
      include: {
        user: {
          select: {
            username: true
          }
        }
      }
    });
  }

}
