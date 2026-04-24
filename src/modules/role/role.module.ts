import { Module } from '@nestjs/common';
import { RoleService } from './role.service';
import { RoleController } from './role.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { LogModule } from '../log/log.module';
import { NetworkModule } from 'src/common/modules/network.module';

@Module({
  controllers: [RoleController],
  providers: [RoleService],
  imports: [PrismaModule, LogModule, NetworkModule]
})
export class RoleModule { }
