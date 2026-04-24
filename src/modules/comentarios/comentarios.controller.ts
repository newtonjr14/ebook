import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ComentariosService } from './comentarios.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { LogContextDto } from '../log/dto/log-context.dto';
import { LogContext } from 'src/common/decorators/log-context.decorator';
import { NetworkService } from 'src/common/services/network.service';


@UseGuards(JwtAuthGuard)
@Controller('comentarios')
export class ComentariosController {
  constructor(
    private readonly comentariosService: ComentariosService,
    private readonly networkService: NetworkService) { }


  @Post(':capituloId')
  criar(
    @Param('capituloId') capituloId: string,
    @Body() body: { texto: string; autor: string },
    @LogContext() logCtx: LogContextDto
  ) {
    logCtx.ipRede = this.networkService.ipPublico;

    return this.comentariosService.criarComentario(
      Number(capituloId),
      body.texto,      
      logCtx
    );
  }

  @Get(':capituloId')
  listar(@Param('capituloId') capituloId: string) {
    return this.comentariosService.listarPorCapitulo(Number(capituloId));
  }


}
