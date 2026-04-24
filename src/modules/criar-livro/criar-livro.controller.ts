import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CriarLivroService } from './criar-livro.service';
import { CreateCriarLivroDto } from './dto/create-criar-livro.dto';
import { UpdateCriarLivroDto } from './dto/update-criar-livro.dto';
import { LogContextDto } from '../log/dto/log-context.dto';
import { LogContext } from 'src/common/decorators/log-context.decorator';
import { NetworkService } from 'src/common/services/network.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';



@UseGuards(JwtAuthGuard)
@Controller('criar-livro')
export class CriarLivroController {

  constructor(
    private readonly criarLivroService: CriarLivroService,
    private readonly networkService: NetworkService
  ) { }

  @Post()
  create(
    @Body() createCriarLivroDto: CreateCriarLivroDto,
    @LogContext() logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.criarLivroService.criar(createCriarLivroDto, logCtx);
  }

  @Get()
  findAll() {
    return this.criarLivroService.listarTodos();
  }


  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.criarLivroService.buscarPorId(+id);
  }

  @Patch('editar/:id')
  update(@Param('id') id: string,
    @Body() updateCriarLivroDto: UpdateCriarLivroDto,
    @LogContext() logCtx: LogContextDto
  ) {
    logCtx.ipRede = this.networkService.ipPublico;
    return this.criarLivroService.atualizar(+id, updateCriarLivroDto, logCtx);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    @LogContext() logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.criarLivroService.remover(+id, logCtx);
  }
}
