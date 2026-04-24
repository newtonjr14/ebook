import { Module } from '@nestjs/common';
import { AutoriaLivroService } from './autoria-livro.service';
import { AutoriaLivroController } from './autoria-livro.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { NetworkModule } from 'src/common/modules/network.module';
import { LogModule } from '../log/log.module';

@Module({
  imports: [PrismaModule, NetworkModule, LogModule],
  controllers: [AutoriaLivroController],
  providers: [AutoriaLivroService],
})
export class AutoriaLivroModule { }
