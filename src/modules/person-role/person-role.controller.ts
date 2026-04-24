import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { PersonRoleService } from './person-role.service';
import { CreatePersonRoleDto } from './dto/create-person-role.dto';
import { UpdatePersonRoleDto } from './dto/update-person-role.dto';
import { LogContextDto } from '../log/dto/log-context.dto';
import { LogContext } from 'src/common/decorators/log-context.decorator';
import { NetworkService } from 'src/common/services/network.service';





@Controller('person-role')
export class PersonRoleController {
  constructor(
    private readonly personRoleService: PersonRoleService,
    private readonly networkService: NetworkService) { }

  @Post()
  create(
    @Body() createPersonRoleDto: CreatePersonRoleDto,
    @LogContext() logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.personRoleService.create(createPersonRoleDto, logCtx);
  }

  @Delete(':personId/:roleId')
  remove(
    @Param('personId', ParseIntPipe) personId: number,
    @Param('roleId', ParseIntPipe) roleId: number,
    @LogContext() logCtx: LogContextDto
  ) {
    logCtx.ipRede = this.networkService.ipPublico;

    return this.personRoleService.remove(personId, roleId, logCtx);
  }

  @Get()
  findAll() {
    return this.personRoleService.findAll();

  }


}
