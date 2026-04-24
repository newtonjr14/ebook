import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PublicacoesService } from './publicacoes.service';
import { CreatePublicacoeDto } from './dto/create-publicacoe.dto';
import { UpdatePublicacoeDto } from './dto/update-publicacoe.dto';

@Controller('publicacoes')
export class PublicacoesController {
  constructor(private readonly publicacoesService: PublicacoesService) {}

  @Post()
  create(@Body() createPublicacoeDto: CreatePublicacoeDto) {
    return this.publicacoesService.create(createPublicacoeDto);
  }

  @Get()
  findAll() {
    return this.publicacoesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.publicacoesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePublicacoeDto: UpdatePublicacoeDto) {
    return this.publicacoesService.update(+id, updatePublicacoeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.publicacoesService.remove(+id);
  }
}
