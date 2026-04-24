import { Module } from '@nestjs/common';
import { PersonRoleService } from './person-role.service';
import { PersonRoleController } from './person-role.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { NetworkModule } from 'src/common/modules/network.module';
import { LogModule } from '../log/log.module';

@Module({
  controllers: [PersonRoleController],
  providers: [PersonRoleService],
  imports: [PrismaModule, NetworkModule, LogModule]
})
export class PersonRoleModule { }
