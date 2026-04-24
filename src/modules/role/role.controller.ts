import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { LogContextDto } from '../log/dto/log-context.dto';
import { LogContext } from 'src/common/decorators/log-context.decorator';
import { NetworkService } from 'src/common/services/network.service';
import { UpdateRoleStatusDto } from './dto/update-role-status.dto';

@Controller('role')
export class RoleController {
  constructor(
    private readonly roleService: RoleService,
    private readonly networkService: NetworkService
  ) { }



  @Post()
  create(
    @Body() createRoleDto: CreateRoleDto,
    @LogContext() logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.roleService.create(createRoleDto, logCtx);
  }

  @Get()
  findAll() {
    return this.roleService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.roleService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateRoleDto: UpdateRoleDto,
    @LogContext() logCtx: LogContextDto) {
    logCtx.ipRede = this.networkService.ipPublico;

    return this.roleService.update(+id, updateRoleDto, logCtx);
  }

  @Patch(':id/status')
  alterarStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRoleStatusDto,
    @LogContext() logCtx: LogContextDto
  ) {
    logCtx.ipRede = this.networkService.ipPublico;

    return this.roleService.alteraStatus(id, dto.active, logCtx);
  }


}
