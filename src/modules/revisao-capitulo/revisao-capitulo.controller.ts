import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { RevisaoCapituloService } from './revisao-capitulo.service';
import { CreateRevisaoCapituloDto } from './dto/create-revisao-capitulo.dto';
import { UpdateRevisaoCapituloDto } from './dto/update-revisao-capitulo.dto';
import { LogContextDto } from '../log/dto/log-context.dto';
import { NetworkService } from 'src/common/services/network.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('revisao-capitulo')
export class RevisaoCapituloController {

  constructor(
    private readonly revisaoCapituloService: RevisaoCapituloService,
    private readonly networkService: NetworkService) { }

  @Post()
  create(
    @Body() createRevisaoCapituloDto: CreateRevisaoCapituloDto,
    logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.revisaoCapituloService.create(createRevisaoCapituloDto, logCtx);
  }

  @Get()
  findAll() {
    return this.revisaoCapituloService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.revisaoCapituloService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateRevisaoCapituloDto,
    logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.revisaoCapituloService.update(+id, dto, logCtx);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.revisaoCapituloService.remove(+id, logCtx);
  }
}
