import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCriarCapituloDto } from './dto/create-criar-capitulo.dto';
import { UpdateCriarCapituloDto } from './dto/update-criar-capitulo.dto';
import { PrismaClient } from 'src/generated/prisma/client';
import { LogService } from '../log/log.service';
import { LogContextDto } from '../log/dto/log-context.dto';
import { Table } from 'src/common/enums/audit/table.enum';
import { Action } from 'src/common/enums/audit/actions.enum';
import { S3Service } from 'src/infra/s3/s3.service';


@Injectable()
export class CriarCapituloService {

  constructor(
    private readonly prisma: PrismaClient,
    private readonly logService: LogService,
    private s3Service: S3Service

  ) { }

  async create(
    dto: CreateCriarCapituloDto,
    logCtx: LogContextDto) {

    return await this.prisma.$transaction(async (tx) => {

      const newValue = await tx.capitulo.create({
        data: {
          ...dto,
          dataPublicacao: dto.dataPublicacao ? new Date(dto.dataPublicacao) : null
        }
      });

      await this.logService.createLog(
        logCtx,
        Table.CAPITULO,
        Action.INSERT,
        newValue,
        null,
        tx
      );

      return newValue;

    });
  }


  /***
   * 
   */
  async findAll() {
    return await this.prisma.capitulo.findMany({
      include: {
        livro: true,
        arquivoCapitulos: true,
        revisaos: true,
        comentarioCapitulos: true
      }
    });
  }



  /***
   * 
   */
  async findOne(id: number) {
    const capitulo = await this.prisma.capitulo.findUnique({
      where: { id },
      include: {
        livro: true,
        arquivoCapitulos: true,
        revisaos: true
      }
    });

    if (!capitulo) {
      throw new HttpException(
        { message: 'Capítulo não encontrado' },
        HttpStatus.NOT_FOUND
      );
    }

    return capitulo;
  }

  async update(
    id: number,
    dto: UpdateCriarCapituloDto,
    logCtx: LogContextDto) {

    return await this.prisma.$transaction(async (tx) => {

      const oldValue = this.findOne(id);

      const newValue = await tx.capitulo.update({
        where: { id },
        data: {
          ...dto,
          dataPublicacao: dto.dataPublicacao ? new Date(dto.dataPublicacao) : undefined
        }
      });

      await this.logService.createLog(
        logCtx,
        Table.CAPITULO,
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
    logCtx: LogContextDto) {


    return await this.prisma.$transaction(async (tx) => {

      const oldValue = this.findOne(id);

      await tx.capitulo.delete({
        where: { id }
      });

      await this.logService.createLog(
        logCtx,
        Table.CAPITULO,
        Action.DELETE,
        null,
        oldValue,
        tx
      );
    });
  }


  /***
   * 
   * 
   */
  async getCapitulo(id: number) {
    const capitulo = await this.prisma.capitulo.findUnique({
      where: { id },
      include: {
        arquivoCapitulos: true, // usa exatamente o nome do seu schema
        comentarioCapitulos: true
      },
    });

    if (!capitulo) {
      throw new NotFoundException('Capítulo não encontrado');
    }

    // 🔥 gerar URL assinada para cada arquivo
    const arquivos = await Promise.all(
      capitulo.arquivoCapitulos.map(async (arquivo) => {
        const url = await this.s3Service.getFileUrl(arquivo.url);
        return {
          ...arquivo,
          url,
        };
      }),
    );   



    return {
      ...capitulo,
      arquivoCapitulos: arquivos,

    };
  }

  /***
   * 
   */
  async uploadArquivoCapitulo(file: Express.Multer.File, capituloId: number) { //capitulo
    // 1. Verifica se o capítulo existe
    const capitulo = await this.prisma.capitulo.findUnique({
      where: { id: capituloId },
    });

    if (!capitulo) {
      throw new NotFoundException('Capítulo não encontrado');
    }

    // 2. Faz upload no S3
    const fileName = await this.s3Service.uploadFile(file);

    // 3. Salva no banco vinculado ao capítulo


    return this.prisma.arquivoCapitulo.create({
      data: {
        capituloId: capituloId,
        formato: file.mimetype, // ex: application/pdf
        url: fileName, // aqui é o caminho no S3
      },
    });
  }

}
