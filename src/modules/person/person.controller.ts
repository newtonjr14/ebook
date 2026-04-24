import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { PersonService } from './person.service';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';
import { LogContext } from 'src/common/decorators/log-context.decorator';
import { LogContextDto } from '../log/dto/log-context.dto';
import { NetworkService } from 'src/common/services/network.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('person')
export class PersonController {
  constructor(
    private readonly personService: PersonService,
    private readonly networkService: NetworkService) { }

  @Post('criar')
  create(
    @Body() createPersonDto: CreatePersonDto,
    @LogContext() logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;

    return this.personService.create(createPersonDto, logCtx);
  }

  @Get()
  findAll() {
    return this.personService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.personService.findOne(+id);
  }

  @Patch('editar/:id')
  update(
    @Param('id') id: string,
    @Body() updatePersonDto: UpdatePersonDto,
    @LogContext() logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.personService.update(+id, updatePersonDto, logCtx);
  }

  /*@Delete('deletar/:id')
  remove(@Param('id') id: string) {
    return this.personService.remove(+id);
  }*/
}
