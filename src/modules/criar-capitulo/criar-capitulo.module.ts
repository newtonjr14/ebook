import { Module } from '@nestjs/common';
import { CriarCapituloService } from './criar-capitulo.service';
import { CriarCapituloController } from './criar-capitulo.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { NetworkModule } from 'src/common/modules/network.module';
import { LogModule } from '../log/log.module';
import { S3Service } from 'src/infra/s3/s3.service';

@Module({
  imports: [PrismaModule, NetworkModule, LogModule],
  controllers: [CriarCapituloController],
  providers: [CriarCapituloService, S3Service],
})
export class CriarCapituloModule { }
