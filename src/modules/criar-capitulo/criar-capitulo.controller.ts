import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile } from '@nestjs/common';
import { CriarCapituloService } from './criar-capitulo.service';
import { CreateCriarCapituloDto } from './dto/create-criar-capitulo.dto';
import { UpdateCriarCapituloDto } from './dto/update-criar-capitulo.dto';
import { NetworkService } from 'src/common/services/network.service';
import { LogContextDto } from '../log/dto/log-context.dto';
import { LogContext } from 'src/common/decorators/log-context.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';

@UseGuards(JwtAuthGuard)
@Controller('criar-capitulo')
export class CriarCapituloController {

  constructor(
    private readonly criarCapituloService: CriarCapituloService,
    private readonly networkService: NetworkService) { }

  @Post()
  create(
    @Body() createCriarCapituloDto: CreateCriarCapituloDto,
    @LogContext() logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.criarCapituloService.create(createCriarCapituloDto, logCtx);
  }

  @Get()
  findAll() {
    return this.criarCapituloService.findAll();
  }

  /*@Get(':id')
  findOne(@Param('id') id: string) {
    return this.criarCapituloService.findOne(+id);
  }*/

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateCriarCapituloDto: UpdateCriarCapituloDto,
    @LogContext() logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.criarCapituloService.update(+id, updateCriarCapituloDto, logCtx);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    @LogContext() logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;

    return this.criarCapituloService.remove(+id, logCtx);
  }


  @Get('capitulo/:id')
  getCapitulo(@Param('id') id: string) {
    return this.criarCapituloService.getCapitulo(Number(id));
  }


  @Post('upload-arquivo/:capituloId')
  @UseInterceptors(FileInterceptor('file'))
  uploadCapitulo(
    @UploadedFile() file: Express.Multer.File,
    @Param('capituloId') capituloId: string,
  ) {
    return this.criarCapituloService.uploadArquivoCapitulo(file, Number(capituloId));
  }



}
