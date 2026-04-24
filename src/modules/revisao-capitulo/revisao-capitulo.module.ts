import { Module } from '@nestjs/common';
import { RevisaoCapituloService } from './revisao-capitulo.service';
import { RevisaoCapituloController } from './revisao-capitulo.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { LogModule } from '../log/log.module';
import { NetworkModule } from 'src/common/modules/network.module';

@Module({
  imports: [PrismaModule, LogModule, NetworkModule],
  controllers: [RevisaoCapituloController],
  providers: [RevisaoCapituloService],
})
export class RevisaoCapituloModule { }
