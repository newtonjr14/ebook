import { Injectable, NotFoundException } from '@nestjs/common';
import { S3Service } from '../../infra/s3/s3.service';
import { PrismaClient } from 'src/generated/prisma/client';



@Injectable()
export class FilesService {
    constructor(
        private prisma: PrismaClient,
        private s3Service: S3Service,
    ) { }

    async upload(file: Express.Multer.File) {
        const fileName = await this.s3Service.uploadFile(file);

        return this.prisma.file.create({
            data: { name: fileName },
        });
    }



    async getFile(id: number) {
        const file = await this.prisma.file.findUnique({
            where: { id },
        });

        if (!file) {
            throw new NotFoundException('Arquivo não encontrado');
        }

        const url = await this.s3Service.getFileUrl(file.name);

        return { ...file, url };
    }

    async uploadCapitulo(file: Express.Multer.File, capituloId: number) { //capitulo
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

        console.log({
            capituloId,
            mimetype: file?.mimetype,
            fileName,
        });
        return this.prisma.arquivoCapitulo.create({
            data: {
                capituloId: capituloId,
                formato: file.mimetype, // ex: application/pdf
                url: fileName, // aqui é o caminho no S3
            },
        });
    }

    async getArquivo(id: number) {
        const arquivo = await this.prisma.arquivoCapitulo.findUnique({
            where: { id },
        });

        if (!arquivo) {
            throw new NotFoundException('Arquivo não encontrado');
        }

        const url = await this.s3Service.getFileUrl(arquivo.url);

        return { ...arquivo, url };
    }


    
}