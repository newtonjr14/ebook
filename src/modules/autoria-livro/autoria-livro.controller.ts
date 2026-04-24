import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AutoriaLivroService } from './autoria-livro.service';
import { CreateAutoriaLivroDto } from './dto/create-autoria-livro.dto';
import { UpdateAutoriaLivroDto } from './dto/update-autoria-livro.dto';
import { NetworkService } from 'src/common/services/network.service';
import { LogContextDto } from '../log/dto/log-context.dto';

@Controller('autoria-livro')
export class AutoriaLivroController {
  constructor(
    private readonly autoriaLivroService: AutoriaLivroService,
    private readonly networkService: NetworkService) { }

  @Post()
  create(
    @Body() createAutoriaLivroDto: CreateAutoriaLivroDto,
    logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.autoriaLivroService.create(createAutoriaLivroDto, logCtx);
  }

  @Get()
  findAll() {
    return this.autoriaLivroService.findAll();
  }

  @Get(':livroId/:pessoaId')
  findOne(
    @Param('livroId') livroId: string,
    @Param('pessoaId') pessoaId: string) {
    return this.autoriaLivroService.findOne(+livroId, +pessoaId);
  }

  @Patch(':livroId/:pessoaId')
  update(
    @Param('livroId') livroId: string,
    @Param('pessoaId') pessoaId: string,
    @Body() dto: UpdateAutoriaLivroDto,
    logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.autoriaLivroService.update(+livroId, +pessoaId, dto, logCtx);
  }

  @Delete(':livroId/:pessoaId')
  remove(
    @Param('livroId') livroId: string,
    @Param('pessoaId') pessoaId: string,
    logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.autoriaLivroService.remove(+livroId, +pessoaId, logCtx);
  }
}
