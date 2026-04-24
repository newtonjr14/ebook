import { Module } from '@nestjs/common';
import { CriarLivroService } from './criar-livro.service';
import { CriarLivroController } from './criar-livro.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { LogModule } from '../log/log.module';
import { NetworkModule } from 'src/common/modules/network.module';

@Module({
  imports: [PrismaModule, LogModule, NetworkModule],
  controllers: [CriarLivroController],
  providers: [CriarLivroService],
})
export class CriarLivroModule { }
