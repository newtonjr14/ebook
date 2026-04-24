import { Module } from '@nestjs/common';
import { FilesController } from './files.controller';
import { FilesService } from './files.service';

import { S3Service } from '../../infra/s3/s3.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    controllers: [FilesController],
    providers: [FilesService, S3Service],
})
export class FilesModule { }