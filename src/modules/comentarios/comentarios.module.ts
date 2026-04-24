import { Module } from '@nestjs/common';
import { ComentariosService } from './comentarios.service';
import { ComentariosController } from './comentarios.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { LogModule } from '../log/log.module';
import { NetworkModule } from 'src/common/modules/network.module';

@Module({
  imports: [PrismaModule, LogModule, NetworkModule],
  controllers: [ComentariosController],
  providers: [ComentariosService],
})
export class ComentariosModule { }
