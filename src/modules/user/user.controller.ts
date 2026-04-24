import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { LogContextDto } from '../log/dto/log-context.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { LogContext } from 'src/common/decorators/log-context.decorator';
import { NetworkService } from 'src/common/services/network.service';



@UseGuards(JwtAuthGuard)
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService,
    private readonly networkService: NetworkService
  ) { }

  @Post('criar')
  create(
    @Body() createUserDto: CreateUserDto,
    @LogContext() logCtx: LogContextDto) {

    logCtx.ipRede = this.networkService.ipPublico;
    return this.userService.create(createUserDto, logCtx);
  }

  @Patch('editar/:id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
    @LogContext() logCtx: LogContextDto
  ) {
    logCtx.ipRede = this.networkService.ipPublico;

    return this.userService.update(+id, dto, logCtx);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id') id: string
  ) {
    return this.userService.findOne(+id);

  }

}
